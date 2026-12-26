/**
 * Cross-platform path helpers and DSH `dsh-resource://file/...` URI builder
 * compatible with `@deepseek-ai/dsh-util-workspace-path` and
 * `@deepseek-ai/dsh-client-ui-sidebar-documentpreview`.
 */

function isWindowsDrivePath(p: string): boolean {
  return /^[A-Za-z]:[\\/]/.test(p);
}

function isUncPath(p: string): boolean {
  return /^(\\\\|\/\/)[^\\/]+[\\/][^\\/]+/.test(p);
}

function normalizePosixSlashes(p: string): string {
  return p.replace(/\\/g, '/').replace(/\/+$/, '');
}

/**
 * Joins a repository root path (Windows or POSIX) with a git-relative POSIX path.
 */
export function joinRepoPath(repoPath: string, relPath: string): string {
  const cleanRel = relPath.replace(/^[\\/]+/, '').replace(/\\/g, '/');
  if (!repoPath) return cleanRel;
  if (!cleanRel) return repoPath;

  const useBackslash = repoPath.includes('\\') && !repoPath.includes('/');
  const base = repoPath.replace(/[\\/]+$/, '');
  if (useBackslash) {
    return `${base}\\${cleanRel.replace(/\//g, '\\')}`;
  }
  return `${base}/${cleanRel}`;
}

function encodeSegment(segment: string): string {
  return encodeURIComponent(segment).replace(/%3A/gi, ':');
}

function encodeFileSegments(posixPath: string): string {
  return posixPath.split('/').map(encodeSegment).join('/');
}

/** Return the path below a known root, including a drive or a Windows network share. */
function relativeToRoot(root: string, file: string): string | null {
  const prefix = normalizePosixSlashes(root) + '/';
  const windows = isWindowsDrivePath(prefix) || isUncPath(prefix);
  const inside = windows ? file.toLowerCase().startsWith(prefix.toLowerCase()) : file.startsWith(prefix);
  return inside ? file.slice(prefix.length) : null;
}

/**
 * Both DSH previewers claim only session-scoped addresses. A path outside the
 * current directory (another workspace root, drive or share) must stay absolute
 * *inside* that address, preserving leading slashes and the Session's identity.
 */
export function buildDshFileResourceAddresses(opts: {
  absPath: string;
  sessionId?: string | null;
  sessionCwd?: string | null;
}): string[] {
  const sid = opts.sessionId?.trim();
  if (!sid || !opts.absPath.trim()) return [];
  const file = normalizePosixSlashes(opts.absPath);
  const relative = opts.sessionCwd ? relativeToRoot(opts.sessionCwd, file) : null;
  const prefix = `dsh-resource://file/session/${encodeSegment(sid)}/`;
  return (relative ? [relative, file] : [file]).map(path => prefix + encodeFileSegments(path));
}

interface FocusRepository {
  readonly id: string;
  readonly path: string;
  readonly changes: readonly { readonly path: string }[];
}

export type WorkbenchFileMatch = { repoId: string; relPath: string };

/** Return the true owner of a session path, or the candidate repositories for a relative change. */
export function workbenchFileCandidates(
  repos: readonly FocusRepository[],
  filePath: string,
  sessionCwd?: string | null
): WorkbenchFileMatch[] {
  const file = normalizePosixSlashes(filePath).replace(/^(?:\.\/)+/, '');
  if (!file || file.split('/').includes('..')) return [];
  const absolute = file.startsWith('/') || isWindowsDrivePath(file);
  const target = absolute ? file : sessionCwd ? normalizePosixSlashes(joinRepoPath(sessionCwd, file)) : null;
  if (target) {
    // The innermost repository owns a file in a nested checkout.
    const owners: WorkbenchFileMatch[] = [];
    let longest = -1;
    for (const repo of repos) {
      const relative = relativeToRoot(repo.path, target);
      if (!relative) continue;
      const length = target.length - relative.length;
      if (length < longest) continue;
      if (length > longest) owners.length = 0;
      longest = length;
      owners.push({ repoId: repo.id, relPath: relative });
    }
    if (owners.length || absolute) return owners;
  }

  // A repository-relative file supplied by a menu can match multiple roots.
  const candidates: WorkbenchFileMatch[] = [];
  for (const repo of repos) {
    const windows = isWindowsDrivePath(repo.path) || isUncPath(repo.path);
    const change = repo.changes.find(({ path }) => {
      const rel = normalizePosixSlashes(path);
      return windows ? rel.toLowerCase() === file.toLowerCase() : rel === file;
    });
    if (change) candidates.push({ repoId: repo.id, relPath: change.path });
  }
  return candidates;
}

/**
 * Reliable clipboard helper that works inside iframes, non-HTTPS webviews, and standard browsers.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }

  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
