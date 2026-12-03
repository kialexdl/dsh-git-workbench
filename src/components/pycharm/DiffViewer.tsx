import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  Columns2,
  FileCode2,
  GitMerge,
  RotateCcw,
  Rows3,
  Space,
} from 'lucide-react';
import { CommitFileEntry, GitFileChange } from '../../types/git';
import {
  applyConflictBlockChoice,
  buildAlignedSplitRows,
  buildUnifiedAnnotatedLines,
  InlineDiffSegment,
  parseConflictBlocks,
} from '../../utils/inlineDiff';

interface DiffViewerProps {
  title: string;
  file: GitFileChange | CommitFileEntry | null;
  isWorkingTree: boolean;
  fileCheckState?: 'none' | 'partial' | 'all';
  onToggleFileCheck?: (fileId: string) => void;
  excludedHunkIds?: Set<string>;
  onToggleHunkCheck?: (fileId: string, hunkId: string) => void;
  onRollbackHunk?: (fileId: string, hunkId: string) => void;
  onResolveConflict?: (fileId: string, resolvedLines: string[]) => void;
  onOpenSourceFile?: (filePath: string, line?: number) => void;
  onBack?: () => void;
  backLabel?: string;
  fileIndex?: number;
  fileCount?: number;
  onPrevFile?: () => void;
  onNextFile?: () => void;
}

function mergeBothConflictLines(
  resultLines: string[],
  localLines: string[],
  remoteLines: string[]
): string {
  const hasMarkers = resultLines.some(
    (l) => l.startsWith('<<<<<<<') || l.startsWith('=======') || l.startsWith('>>>>>>>')
  );
  if (hasMarkers) {
    const merged: string[] = [];
    for (const line of resultLines) {
      if (
        line.startsWith('<<<<<<<') ||
        line.startsWith('=======') ||
        line.startsWith('>>>>>>>') ||
        line.startsWith('|||||||')
      ) {
        continue;
      }
      merged.push(line);
    }
    return merged.join('\n');
  }
  return [...localLines, ...remoteLines].join('\n');
}

function renderSegmentedText(
  content: string,
  segments: InlineDiffSegment[] | undefined,
  highlightClass: string
) {
  if (!segments || segments.length === 0) {
    return content;
  }
  return segments.map((seg, i) =>
    seg.changed ? (
      <span key={i} className={`${highlightClass} rounded-[2px]`}>
        {seg.text}
      </span>
    ) : (
      <React.Fragment key={i}>{seg.text}</React.Fragment>
    )
  );
}

export const DiffViewer: React.FC<DiffViewerProps> = ({
  title,
  file,
  isWorkingTree,
  fileCheckState = 'none',
  onToggleFileCheck,
  excludedHunkIds,
  onToggleHunkCheck,
  onRollbackHunk,
  onResolveConflict,
  onOpenSourceFile,
  onBack,
  backLabel,
  fileIndex,
  fileCount,
  onPrevFile,
  onNextFile,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const hunkRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const [viewModeOverride, setViewModeOverride] = useState<'unified' | 'split' | null>(null);
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
  const [activeHunkIdx, setActiveHunkIdx] = useState(0);
  const [confirmRollbackHunkId, setConfirmRollbackHunkId] = useState<string | null>(null);
  const [resultDraft, setResultDraft] = useState('');

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    setContainerWidth(el.clientWidth);
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isNarrow = containerWidth > 0 && containerWidth < 620;
  const viewMode: 'unified' | 'split' = viewModeOverride ?? (isNarrow ? 'unified' : 'split');

  const gitFile = file && 'id' in file ? (file as GitFileChange) : null;
  const conflict = gitFile?.conflict;

  const firstChangedLine = useMemo(() => {
    if (!file) return undefined;
    for (const h of file.hunks) {
      const added = h.lines.find((l) => l.type === 'add' && l.newLine);
      if (added?.newLine) return added.newLine;
      if (h.newStart > 0) return h.newStart;
    }
    return undefined;
  }, [file]);

  useEffect(() => {
    setActiveHunkIdx(0);
    setConfirmRollbackHunkId(null);
    hunkRefs.current = [];
  }, [file?.path]);

  useEffect(() => {
    if (conflict) {
      setResultDraft(conflict.resultLines.join('\n'));
    }
  }, [conflict, gitFile?.id]);

  const conflictBlocks = useMemo(
    () => (conflict && !conflict.resolved ? parseConflictBlocks(resultDraft) : []),
    [conflict, resultDraft]
  );

  const jumpToHunk = (nextIdx: number) => {
    if (!file || file.hunks.length === 0) return;
    const clamped = ((nextIdx % file.hunks.length) + file.hunks.length) % file.hunks.length;
    setActiveHunkIdx(clamped);
    const target = hunkRefs.current[clamped];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const canStepFiles =
    typeof fileIndex === 'number' &&
    typeof fileCount === 'number' &&
    fileCount > 1 &&
    Boolean(onPrevFile) &&
    Boolean(onNextFile);

  if (!file) {
    return (
      <div
        ref={containerRef}
        className="h-full flex flex-col items-center justify-center bg-[#1E1F22] p-4 text-center text-xs text-[#6F737A] gap-2"
      >
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="h-7 px-2.5 rounded bg-[#2B2D30] hover:bg-[#323438] text-xs text-[#DFE1E5] flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{backLabel || '返回'}</span>
          </button>
        )}
        <div>从变更列表或提交记录中选择文件以查看 Diff 对比</div>
      </div>
    );
  }

  // Three-Way Merge Conflict Resolver when conflicted file is selected
  if (gitFile && conflict && !conflict.resolved) {
    const narrowConflict = containerWidth > 0 && containerWidth < 720;
    return (
      <div ref={containerRef} className="h-full flex flex-col bg-[#1E1F22] min-h-0">
        {/* Conflict Header */}
        <div className="px-3 py-1.5 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="h-6 px-1.5 rounded hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white flex items-center gap-1 cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{backLabel || '返回'}</span>
              </button>
            )}
            <AlertTriangle className="w-3.5 h-3.5 text-[#F75464] shrink-0" />
            <span className="text-xs font-mono font-medium text-[#DFE1E5] truncate">
              {file.path}
            </span>
            <span className="text-[11px] text-[#F75464] whitespace-nowrap">
              {conflictBlocks.length > 0
                ? `剩余 ${conflictBlocks.length} 处冲突块`
                : '三方冲突解决'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1 shrink-0">
            {onOpenSourceFile && (
              <button
                type="button"
                onClick={() => onOpenSourceFile(file.path)}
                title="使用文件查看器打开源文件"
                className="h-6 px-2 rounded hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <FileCode2 className="w-3 h-3" />
                <span>源文件</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setResultDraft(conflict.localLines.join('\n'))}
              className="h-6 px-2 rounded hover:bg-[#323438] text-[11px] text-[#548AF7] cursor-pointer"
            >
              全部采用本地
            </button>
            <button
              type="button"
              onClick={() => setResultDraft(conflict.remoteLines.join('\n'))}
              className="h-6 px-2 rounded hover:bg-[#323438] text-[11px] text-[#57965C] cursor-pointer"
            >
              全部采用远程
            </button>
            <button
              type="button"
              onClick={() =>
                setResultDraft(
                  mergeBothConflictLines(
                    conflict.resultLines,
                    conflict.localLines,
                    conflict.remoteLines
                  )
                )
              }
              className="h-6 px-2 rounded hover:bg-[#323438] text-[11px] text-[#E0A545] cursor-pointer"
            >
              合并双方
            </button>
            <button
              type="button"
              onClick={() => onResolveConflict?.(gitFile.id, resultDraft.split('\n'))}
              className="h-6 px-2.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-[11px] font-medium text-white flex items-center gap-1 cursor-pointer"
            >
              <Check className="w-3 h-3" />
              <span>应用并标记已解决</span>
            </button>
          </div>
        </div>

        {/* Per-Block Conflict Resolution Strip */}
        {conflictBlocks.length > 0 && (
          <div className="px-3 py-1.5 border-b border-[#393B40] bg-[#222429] space-y-1 max-h-36 overflow-y-auto shrink-0">
            {conflictBlocks.map((block) => (
              <div
                key={`${block.startLine}-${block.endLine}`}
                className="flex flex-wrap items-center justify-between gap-2 px-2 py-1 rounded bg-[#2B2D30] text-[11px]"
              >
                <div className="flex items-center gap-2 min-w-0 font-mono">
                  <span className="text-[#F75464] font-medium shrink-0">
                    冲突块 #{block.index + 1}
                  </span>
                  <span className="text-[#868A91] tabular-nums shrink-0">
                    L{block.startLine + 1}–{block.endLine + 1}
                  </span>
                  <span className="text-[#9DA0A8] truncate">
                    本地 {block.localLines.length} 行 · 远程 {block.remoteLines.length} 行
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setResultDraft((prev) =>
                        applyConflictBlockChoice(prev, block.index, 'local')
                      )
                    }
                    className="h-5 px-2 rounded bg-[#548AF7]/15 hover:bg-[#548AF7]/30 text-[#548AF7] cursor-pointer"
                  >
                    采用本地
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setResultDraft((prev) =>
                        applyConflictBlockChoice(prev, block.index, 'remote')
                      )
                    }
                    className="h-5 px-2 rounded bg-[#57965C]/15 hover:bg-[#57965C]/30 text-[#57965C] cursor-pointer"
                  >
                    采用远程
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setResultDraft((prev) =>
                        applyConflictBlockChoice(prev, block.index, 'both')
                      )
                    }
                    className="h-5 px-2 rounded bg-[#E0A545]/15 hover:bg-[#E0A545]/30 text-[#E0A545] cursor-pointer"
                  >
                    两者保留
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 3-Pane Merge Grid */}
        <div
          className={`flex-1 min-h-0 ${
            narrowConflict
              ? 'flex flex-col divide-y divide-[#393B40] overflow-y-auto'
              : 'grid grid-cols-3 divide-x divide-[#393B40] overflow-hidden'
          }`}
        >
          {/* Local Pane */}
          <div className={`flex flex-col ${narrowConflict ? 'min-h-[140px]' : 'min-h-0'}`}>
            <div className="px-3 py-1.5 bg-[#2B2D30] border-b border-[#393B40] text-[11px] font-mono text-[#548AF7] flex items-center justify-between">
              <span className="truncate">{conflict.localLabel}</span>
              <span>Local</span>
            </div>
            <div className="flex-1 overflow-auto p-2 font-mono text-[12px] leading-5">
              {conflict.localLines.map((line, i) => (
                <div key={i} className="flex hover:bg-[#26282E]">
                  <span className="w-7 text-right pr-2 text-[#6F737A] select-none tabular-nums">
                    {i + 1}
                  </span>
                  <span className="text-[#DFE1E5] whitespace-pre">{line}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Result Editable Pane */}
          <div
            className={`flex flex-col bg-[#1B1C1F] ${narrowConflict ? 'min-h-[180px]' : 'min-h-0'}`}
          >
            <div className="px-3 py-1.5 bg-[#2B2D30] border-b border-[#393B40] text-[11px] font-mono text-[#E0A545] flex items-center justify-between">
              <span className="flex items-center gap-1">
                <GitMerge className="w-3 h-3" />
                Result (可手动编辑)
              </span>
            </div>
            <textarea
              value={resultDraft}
              onChange={(e) => setResultDraft(e.target.value)}
              spellCheck={false}
              className="flex-1 w-full p-2.5 bg-transparent font-mono text-[12px] leading-5 text-[#DFE1E5] focus:outline-none resize-none"
            />
          </div>

          {/* Remote Pane */}
          <div className={`flex flex-col ${narrowConflict ? 'min-h-[140px]' : 'min-h-0'}`}>
            <div className="px-3 py-1.5 bg-[#2B2D30] border-b border-[#393B40] text-[11px] font-mono text-[#57965C] flex items-center justify-between">
              <span className="truncate">{conflict.remoteLabel}</span>
              <span>Remote</span>
            </div>
            <div className="flex-1 overflow-auto p-2 font-mono text-[12px] leading-5">
              {conflict.remoteLines.map((line, i) => (
                <div key={i} className="flex hover:bg-[#26282E]">
                  <span className="w-7 text-right pr-2 text-[#6F737A] select-none tabular-nums">
                    {i + 1}
                  </span>
                  <span className="text-[#DFE1E5] whitespace-pre">{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="h-full flex flex-col bg-[#1E1F22] min-h-0">
      {/* Compact Single-Zone Diff Header */}
      <div className="px-2.5 sm:px-3 py-1.5 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5 min-w-0 flex-1">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              title={backLabel || '返回'}
              className="h-6 px-1.5 rounded hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white flex items-center gap-1 cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{backLabel || '返回'}</span>
            </button>
          )}
          <span className="text-[11px] text-[#868A91] shrink-0 hidden md:inline">{title}</span>
          <span className="text-[#4E5157] shrink-0 hidden md:inline" aria-hidden="true">
            /
          </span>
          <span className="text-xs font-mono font-medium text-[#DFE1E5] truncate" title={file.path}>
            {file.path}
          </span>
          <span className="text-[11px] font-mono tabular-nums text-[#57965C] shrink-0">
            +{file.additions}
          </span>
          <span className="text-[11px] font-mono tabular-nums text-[#F75464] shrink-0">
            -{file.deletions}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {/* File-level commit inclusion tri-state checkbox (Plan 2) */}
          {isWorkingTree && gitFile && onToggleFileCheck && (
            <label
              title={
                fileCheckState === 'all'
                  ? '已全选此文件纳入本次提交（点击取消）'
                  : fileCheckState === 'partial'
                  ? '已勾选部分代码块（点击全选此文件）'
                  : '勾选以将此文件纳入本次提交'
              }
              className="h-6 px-2 mr-0.5 rounded bg-[#1E1F22] border border-[#393B40] hover:border-[#4E5157] text-[11px] text-[#DFE1E5] flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 select-none transition-colors"
            >
              <input
                type="checkbox"
                ref={(el) => {
                  if (el) el.indeterminate = fileCheckState === 'partial';
                }}
                checked={fileCheckState === 'all'}
                onChange={() => onToggleFileCheck(gitFile.id)}
                className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer"
              />
              <span>纳入本次提交</span>
            </label>
          )}

          {/* Continuous File Navigation (Prev / Next File) */}
          {canStepFiles && (
            <div className="flex items-center gap-0.5 pr-1 mr-0.5 border-r border-[#393B40]">
              <button
                type="button"
                onClick={onPrevFile}
                title="上一个变更文件"
                className="h-6 w-6 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="text-[10px] font-mono tabular-nums text-[#868A91] px-0.5">
                {(fileIndex ?? 0) + 1}/{fileCount}
              </span>
              <button
                type="button"
                onClick={onNextFile}
                title="下一个变更文件"
                className="h-6 w-6 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Hunk Jump Navigation */}
          {file.hunks.length > 1 && (
            <div className="flex items-center gap-0.5 pr-1 mr-0.5 border-r border-[#393B40]">
              <button
                type="button"
                onClick={() => jumpToHunk(activeHunkIdx - 1)}
                title="上一个变更块 (Hunk)"
                className="h-6 w-6 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white flex items-center justify-center cursor-pointer"
              >
                <ArrowUp className="w-3 h-3" />
              </button>
              <span className="text-[10px] font-mono tabular-nums text-[#868A91] px-0.5">
                H{activeHunkIdx + 1}/{file.hunks.length}
              </span>
              <button
                type="button"
                onClick={() => jumpToHunk(activeHunkIdx + 1)}
                title="下一个变更块 (Hunk)"
                className="h-6 w-6 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-white flex items-center justify-center cursor-pointer"
              >
                <ArrowDown className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Ignore Whitespace Toggle */}
          <button
            type="button"
            onClick={() => setIgnoreWhitespace((v) => !v)}
            title={ignoreWhitespace ? '已忽略纯空白字符差异（点击恢复显示）' : '忽略纯空白字符差异'}
            className={`h-6 px-1.5 rounded text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors ${
              ignoreWhitespace
                ? 'bg-[#2E436E] text-white'
                : 'text-[#9DA0A8] hover:text-white hover:bg-[#323438]'
            }`}
          >
            <Space className="w-3 h-3" />
            <span className="hidden lg:inline">忽略空白</span>
          </button>

          {onOpenSourceFile && (
            <button
              type="button"
              onClick={() => onOpenSourceFile(file.path, firstChangedLine)}
              title={
                firstChangedLine
                  ? `在文件查看器中打开源文件 (定位到第 ${firstChangedLine} 行)`
                  : '在文件查看器中打开源文件'
              }
              className="h-6 px-2 rounded hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <FileCode2 className="w-3 h-3 text-[#548AF7]" />
              <span className="hidden sm:inline">源文件</span>
            </button>
          )}

          <div className="flex items-center gap-0.5 p-0.5 rounded bg-[#1E1F22] shrink-0">
            <button
              type="button"
              onClick={() => setViewModeOverride('split')}
              title="分栏对比视图"
              className={`h-5 px-1.5 rounded text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                viewMode === 'split'
                  ? 'bg-[#2E436E] text-white'
                  : 'text-[#868A91] hover:text-white'
              }`}
            >
              <Columns2 className="w-3 h-3" />
              <span className="hidden md:inline">分栏</span>
            </button>
            <button
              type="button"
              onClick={() => setViewModeOverride('unified')}
              title="统一视图"
              className={`h-5 px-1.5 rounded text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                viewMode === 'unified'
                  ? 'bg-[#2E436E] text-white'
                  : 'text-[#868A91] hover:text-white'
              }`}
            >
              <Rows3 className="w-3 h-3" />
              <span className="hidden md:inline">统一</span>
            </button>
          </div>
        </div>
      </div>

      {/* Diff Hunks Body */}
      <div className="flex-1 overflow-auto font-mono text-[12px] leading-5">
        {file.hunks.length === 0 ? (
          <div className="p-6 text-center text-xs font-sans text-[#868A91]">
            {conflict?.resolved
              ? '冲突已解决并暂存，可继续完成合并或提交。'
              : '该文件仅包含元数据或无行级文本差异片段。'}
          </div>
        ) : (
          file.hunks.map((hunk, hunkIdx) => {
            const unifiedLines =
              viewMode === 'unified'
                ? buildUnifiedAnnotatedLines(hunk.lines, ignoreWhitespace)
                : [];
            const splitRows =
              viewMode === 'split'
                ? buildAlignedSplitRows(hunk.lines, ignoreWhitespace)
                : [];
            const isMultiHunk = file.hunks.length > 1;
            const isHunkIncluded =
              isWorkingTree && gitFile
                ? fileCheckState === 'all'
                  ? true
                  : fileCheckState === 'none'
                  ? false
                  : !(excludedHunkIds?.has(hunk.id) ?? false)
                : true;
            const isConfirmingRollback = confirmRollbackHunkId === hunk.id;
            const dimHunkLines =
              isWorkingTree && gitFile && isMultiHunk && !isHunkIncluded;

            return (
              <div
                key={hunk.id}
                ref={(el) => {
                  hunkRefs.current[hunkIdx] = el;
                }}
                className="group/hunk border-b border-[#323438]"
              >
                {/* Hunk Toolbar */}
                <div className="px-3 py-1 bg-[#26282E] border-y border-[#323438] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#868A91]">
                  {isWorkingTree && gitFile && isMultiHunk && onToggleHunkCheck ? (
                    <label className="flex items-center gap-2 min-w-0 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={isHunkIncluded}
                        onChange={() => onToggleHunkCheck(gitFile.id, hunk.id)}
                        className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0] cursor-pointer shrink-0"
                      />
                      <span className="truncate font-mono">{hunk.header}</span>
                      <span
                        className={`text-[10px] font-sans whitespace-nowrap shrink-0 ${
                          isHunkIncluded ? 'text-[#548AF7]' : 'text-[#6F737A]'
                        }`}
                      >
                        · {isHunkIncluded ? '已包含此块' : '未包含此块'}
                      </span>
                    </label>
                  ) : isWorkingTree && gitFile && !isMultiHunk ? (
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="truncate font-mono">{hunk.header}</span>
                      <span className="text-[10px] font-sans text-[#6F737A] whitespace-nowrap shrink-0">
                        · 单块改动，随文件复选框同步
                      </span>
                    </div>
                  ) : (
                    <span className="truncate max-w-full">{hunk.header}</span>
                  )}

                  {isWorkingTree && gitFile && onRollbackHunk && (
                    <div className="flex items-center gap-1 shrink-0 font-sans">
                      {isConfirmingRollback ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmRollbackHunkId(null);
                              onRollbackHunk(gitFile.id, hunk.id);
                            }}
                            className="h-5 px-2 rounded bg-[#F75464] hover:bg-[#ff6978] text-[11px] font-medium text-white cursor-pointer whitespace-nowrap"
                          >
                            确认撤销此块
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmRollbackHunkId(null)}
                            className="h-5 px-1.5 rounded bg-[#1E1F22] hover:bg-[#323438] text-[11px] text-[#9DA0A8] hover:text-white cursor-pointer whitespace-nowrap"
                          >
                            取消
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmRollbackHunkId(hunk.id)}
                          title="撤销该代码块改动至 HEAD"
                          className={`px-2 py-0.5 rounded hover:bg-[#323438] text-[#9DA0A8] hover:text-[#F75464] flex items-center gap-1 cursor-pointer whitespace-nowrap transition-opacity ${
                            isNarrow
                              ? 'opacity-100'
                              : 'opacity-0 group-hover/hunk:opacity-100'
                          }`}
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>撤销块</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {viewMode === 'unified' ? (
                  <div className={dimHunkLines ? 'opacity-50 transition-opacity' : 'transition-opacity'}>
                    {unifiedLines.map(({ line, segments }, idx) => (
                      <div
                        key={idx}
                        className={`flex ${
                          line.type === 'add'
                            ? 'bg-[#294436]/50'
                            : line.type === 'del'
                            ? 'bg-[#48272B]/50'
                            : 'hover:bg-[#26282E]'
                        }`}
                      >
                        <span className="w-10 text-right pr-2 text-[#6F737A] select-none tabular-nums shrink-0">
                          {line.oldLine ?? ''}
                        </span>
                        <span className="w-10 text-right pr-2 text-[#6F737A] select-none tabular-nums shrink-0 border-r border-[#323438]">
                          {line.newLine ?? ''}
                        </span>
                        <span
                          className={`w-5 text-center select-none shrink-0 ${
                            line.type === 'add'
                              ? 'text-[#57965C]'
                              : line.type === 'del'
                              ? 'text-[#F75464]'
                              : 'text-[#6F737A]'
                          }`}
                        >
                          {line.type === 'add' ? '+' : line.type === 'del' ? '-' : ' '}
                        </span>
                        <span className="px-2 text-[#DFE1E5] whitespace-pre">
                          {line.type === 'del'
                            ? renderSegmentedText(line.content, segments, 'bg-[#F75464]/35 text-white')
                            : line.type === 'add'
                            ? renderSegmentedText(line.content, segments, 'bg-[#57965C]/35 text-white')
                            : line.content}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    className={`divide-y divide-[#2B2D30]/40 transition-opacity ${
                      dimHunkLines ? 'opacity-50' : ''
                    }`}
                  >
                    {splitRows.map((row, idx) => {
                      const leftDeleted =
                        row.left?.type === 'del' && !(ignoreWhitespace && row.whitespaceOnly);
                      const rightAdded =
                        row.right?.type === 'add' && !(ignoreWhitespace && row.whitespaceOnly);
                      return (
                        <div key={idx} className="grid grid-cols-2 divide-x divide-[#323438]">
                          {/* Left (Before) */}
                          <div
                            className={`flex min-w-0 ${
                              leftDeleted ? 'bg-[#48272B]/50' : row.left === null ? 'bg-[#191A1D]' : ''
                            }`}
                          >
                            <span className="w-10 text-right pr-2 text-[#6F737A] select-none tabular-nums shrink-0 border-r border-[#323438]">
                              {row.left?.oldLine ?? ''}
                            </span>
                            <span className="px-2 text-[#DFE1E5] whitespace-pre overflow-x-auto">
                              {row.left
                                ? leftDeleted
                                  ? renderSegmentedText(
                                      row.left.content,
                                      row.leftSegments,
                                      'bg-[#F75464]/35 text-white'
                                    )
                                  : row.left.content
                                : ''}
                            </span>
                          </div>
                          {/* Right (After) */}
                          <div
                            className={`flex min-w-0 ${
                              rightAdded ? 'bg-[#294436]/50' : row.right === null ? 'bg-[#191A1D]' : ''
                            }`}
                          >
                            <span className="w-10 text-right pr-2 text-[#6F737A] select-none tabular-nums shrink-0 border-r border-[#323438]">
                              {row.right?.newLine ?? ''}
                            </span>
                            <span className="px-2 text-[#DFE1E5] whitespace-pre overflow-x-auto">
                              {row.right
                                ? rightAdded
                                  ? renderSegmentedText(
                                      row.right.content,
                                      row.rightSegments,
                                      'bg-[#57965C]/35 text-white'
                                    )
                                  : row.right.content
                                : ''}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
