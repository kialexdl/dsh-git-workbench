import { DiffLine } from '../types/git';

export interface InlineDiffSegment {
  text: string;
  changed: boolean;
}

export interface AlignedSplitRow {
  left: DiffLine | null;
  right: DiffLine | null;
  leftSegments?: InlineDiffSegment[];
  rightSegments?: InlineDiffSegment[];
  whitespaceOnly?: boolean;
}

export interface AnnotatedUnifiedLine {
  line: DiffLine;
  segments?: InlineDiffSegment[];
  whitespaceOnly?: boolean;
}

export interface ParsedConflictBlock {
  index: number;
  startLine: number;
  endLine: number;
  localLabel: string;
  remoteLabel: string;
  localLines: string[];
  remoteLines: string[];
}

function tokenizeLine(str: string): string[] {
  // Split into identifiers/words, whitespace runs, or single punctuation chars
  return str.match(/[A-Za-z0-9_\u4e00-\u9fa5]+|\s+|[^\sA-Za-z0-9_\u4e00-\u9fa5]/g) ?? [];
}

function mergeSegments(raw: InlineDiffSegment[]): InlineDiffSegment[] {
  const merged: InlineDiffSegment[] = [];
  for (const seg of raw) {
    if (!seg.text) continue;
    const prev = merged[merged.length - 1];
    if (prev && prev.changed === seg.changed) {
      prev.text += seg.text;
    } else {
      merged.push({ ...seg });
    }
  }
  return merged;
}

/**
 * Computes token-level inline diff highlights between a deleted line and an added line.
 * Falls back gracefully for very long lines (> 1200 chars) to keep rendering instantaneous.
 */
export function computeInlineDiff(
  oldStr: string,
  newStr: string
): { oldSegments: InlineDiffSegment[]; newSegments: InlineDiffSegment[] } {
  if (oldStr === newStr) {
    return {
      oldSegments: [{ text: oldStr, changed: false }],
      newSegments: [{ text: newStr, changed: false }],
    };
  }

  if (oldStr.length > 1200 || newStr.length > 1200) {
    // Fast common prefix / suffix fallback for minified lines
    let prefix = 0;
    const minLen = Math.min(oldStr.length, newStr.length);
    while (prefix < minLen && oldStr[prefix] === newStr[prefix]) prefix++;
    let suffix = 0;
    while (
      suffix < minLen - prefix &&
      oldStr[oldStr.length - 1 - suffix] === newStr[newStr.length - 1 - suffix]
    ) {
      suffix++;
    }
    const oldMid = oldStr.slice(prefix, oldStr.length - suffix);
    const newMid = newStr.slice(prefix, newStr.length - suffix);
    return {
      oldSegments: mergeSegments([
        { text: oldStr.slice(0, prefix), changed: false },
        { text: oldMid, changed: true },
        { text: suffix > 0 ? oldStr.slice(oldStr.length - suffix) : '', changed: false },
      ]),
      newSegments: mergeSegments([
        { text: newStr.slice(0, prefix), changed: false },
        { text: newMid, changed: true },
        { text: suffix > 0 ? newStr.slice(newStr.length - suffix) : '', changed: false },
      ]),
    };
  }

  const a = tokenizeLine(oldStr);
  const b = tokenizeLine(newStr);

  // Trim common prefix & suffix tokens first
  let start = 0;
  const minTokens = Math.min(a.length, b.length);
  while (start < minTokens && a[start] === b[start]) start++;

  let endA = a.length - 1;
  let endB = b.length - 1;
  while (endA >= start && endB >= start && a[endA] === b[endB]) {
    endA--;
    endB--;
  }

  const prefixText = a.slice(0, start).join('');
  const suffixText = a.slice(endA + 1).join('');
  const midA = a.slice(start, endA + 1);
  const midB = b.slice(start, endB + 1);

  // Guard LCS matrix size
  if (midA.length * midB.length > 20000) {
    return {
      oldSegments: mergeSegments([
        { text: prefixText, changed: false },
        { text: midA.join(''), changed: true },
        { text: suffixText, changed: false },
      ]),
      newSegments: mergeSegments([
        { text: prefixText, changed: false },
        { text: midB.join(''), changed: true },
        { text: suffixText, changed: false },
      ]),
    };
  }

  const m = midA.length;
  const n = midB.length;
  const dp: Uint16Array[] = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (midA[i] === midB[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
      }
    }
  }

  const oldSegs: InlineDiffSegment[] = [{ text: prefixText, changed: false }];
  const newSegs: InlineDiffSegment[] = [{ text: prefixText, changed: false }];

  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (midA[i] === midB[j]) {
      oldSegs.push({ text: midA[i], changed: false });
      newSegs.push({ text: midB[j], changed: false });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      oldSegs.push({ text: midA[i], changed: true });
      i++;
    } else {
      newSegs.push({ text: midB[j], changed: true });
      j++;
    }
  }
  while (i < m) {
    oldSegs.push({ text: midA[i++], changed: true });
  }
  while (j < n) {
    newSegs.push({ text: midB[j++], changed: true });
  }

  oldSegs.push({ text: suffixText, changed: false });
  newSegs.push({ text: suffixText, changed: false });

  return {
    oldSegments: mergeSegments(oldSegs),
    newSegments: mergeSegments(newSegs),
  };
}

function isWhitespaceOnlyChange(a: string, b: string): boolean {
  return a.replace(/\s+/g, '') === b.replace(/\s+/g, '');
}

/**
 * Aligns consecutive `del` and `add` runs side-by-side for Split Diff mode and attaches
 * inline token-level diff segments for paired lines.
 */
export function buildAlignedSplitRows(
  lines: DiffLine[],
  ignoreWhitespace = false
): AlignedSplitRow[] {
  const rows: AlignedSplitRow[] = [];
  let i = 0;

  while (i < lines.length) {
    const curr = lines[i];
    if (curr.type !== 'del' && curr.type !== 'add') {
      rows.push({ left: curr, right: curr });
      i++;
      continue;
    }

    const dels: DiffLine[] = [];
    const adds: DiffLine[] = [];
    while (i < lines.length && lines[i].type === 'del') {
      dels.push(lines[i++]);
    }
    while (i < lines.length && lines[i].type === 'add') {
      adds.push(lines[i++]);
    }

    const count = Math.max(dels.length, adds.length);
    for (let k = 0; k < count; k++) {
      const left = dels[k] ?? null;
      const right = adds[k] ?? null;
      if (left && right) {
        const wsOnly = isWhitespaceOnlyChange(left.content, right.content);
        if (ignoreWhitespace && wsOnly) {
          rows.push({ left, right, whitespaceOnly: true });
        } else {
          const { oldSegments, newSegments } = computeInlineDiff(left.content, right.content);
          rows.push({
            left,
            right,
            leftSegments: oldSegments,
            rightSegments: newSegments,
            whitespaceOnly: wsOnly,
          });
        }
      } else {
        rows.push({ left, right });
      }
    }
  }

  return rows;
}

/**
 * Annotates Unified Diff lines with inline token-level diff segments when consecutive
 * `del` and `add` lines pair up.
 */
export function buildUnifiedAnnotatedLines(
  lines: DiffLine[],
  ignoreWhitespace = false
): AnnotatedUnifiedLine[] {
  const result: AnnotatedUnifiedLine[] = [];
  let i = 0;

  while (i < lines.length) {
    const curr = lines[i];
    if (curr.type !== 'del' && curr.type !== 'add') {
      result.push({ line: curr });
      i++;
      continue;
    }

    const dels: DiffLine[] = [];
    const adds: DiffLine[] = [];
    while (i < lines.length && lines[i].type === 'del') {
      dels.push(lines[i++]);
    }
    while (i < lines.length && lines[i].type === 'add') {
      adds.push(lines[i++]);
    }

    const pairCount = Math.min(dels.length, adds.length);
    const delMeta: Array<{ segments?: InlineDiffSegment[]; wsOnly?: boolean }> = [];
    const addMeta: Array<{ segments?: InlineDiffSegment[]; wsOnly?: boolean }> = [];

    for (let k = 0; k < pairCount; k++) {
      const wsOnly = isWhitespaceOnlyChange(dels[k].content, adds[k].content);
      if (ignoreWhitespace && wsOnly) {
        delMeta.push({ wsOnly: true });
        addMeta.push({ wsOnly: true });
      } else {
        const { oldSegments, newSegments } = computeInlineDiff(dels[k].content, adds[k].content);
        delMeta.push({ segments: oldSegments, wsOnly });
        addMeta.push({ segments: newSegments, wsOnly });
      }
    }

    dels.forEach((line, idx) => {
      const meta = delMeta[idx];
      if (ignoreWhitespace && meta?.wsOnly) return;
      result.push({
        line,
        segments: meta?.segments,
        whitespaceOnly: meta?.wsOnly,
      });
    });

    adds.forEach((line, idx) => {
      const meta = addMeta[idx];
      if (ignoreWhitespace && meta?.wsOnly) {
        // Render as neutral context line when ignoring whitespace-only changes
        result.push({
          line: { ...line, type: 'context' },
          whitespaceOnly: true,
        });
        return;
      }
      result.push({
        line,
        segments: meta?.segments,
        whitespaceOnly: meta?.wsOnly,
      });
    });
  }

  return result;
}

/**
 * Parses standard Git conflict markers (`<<<<<<< ... ======= ... >>>>>>>`, including diff3 `|||||||`)
 * so users can resolve individual conflict blocks one by one.
 */
export function parseConflictBlocks(text: string): ParsedConflictBlock[] {
  const lines = text.split('\n');
  const blocks: ParsedConflictBlock[] = [];
  let i = 0;
  let blockIdx = 0;

  while (i < lines.length) {
    if (lines[i].startsWith('<<<<<<<')) {
      const startLine = i;
      const localLabel = lines[i].slice(7).trim() || 'Local';
      const localLines: string[] = [];
      const remoteLines: string[] = [];
      let state: 'local' | 'base' | 'remote' = 'local';
      let remoteLabel = 'Remote';
      let j = i + 1;
      let closed = false;

      while (j < lines.length) {
        const l = lines[j];
        if (l.startsWith('|||||||') && state === 'local') {
          state = 'base';
        } else if (l.startsWith('=======') && (state === 'local' || state === 'base')) {
          state = 'remote';
        } else if (l.startsWith('>>>>>>>') && state === 'remote') {
          remoteLabel = l.slice(7).trim() || 'Remote';
          closed = true;
          break;
        } else if (state === 'local') {
          localLines.push(l);
        } else if (state === 'remote') {
          remoteLines.push(l);
        }
        j++;
      }

      if (closed) {
        blocks.push({
          index: blockIdx++,
          startLine,
          endLine: j,
          localLabel,
          remoteLabel,
          localLines,
          remoteLines,
        });
        i = j + 1;
        continue;
      }
    }
    i++;
  }

  return blocks;
}

/**
 * Replaces a single parsed conflict block in `text` with Local, Remote, or Both lines.
 */
export function applyConflictBlockChoice(
  text: string,
  targetBlockIndex: number,
  choice: 'local' | 'remote' | 'both'
): string {
  const blocks = parseConflictBlocks(text);
  const block = blocks.find((b) => b.index === targetBlockIndex);
  if (!block) return text;
  const lines = text.split('\n');
  const replacement =
    choice === 'local'
      ? block.localLines
      : choice === 'remote'
      ? block.remoteLines
      : [...block.localLines, ...block.remoteLines];
  lines.splice(block.startLine, block.endLine - block.startLine + 1, ...replacement);
  return lines.join('\n');
}
