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

function encodeFileSegments(posixPath: string): string {
  return posixPath
    .split('/')
    .map((seg) => encodeURIComponent(seg).replace(/%3A/gi, ':'))
    .join('/');
}

function buildAbsoluteFileAddress(absPath: string): string {
  const normalized = absPath.replace(/\\/g, '/');
  if (isUncPath(absPath)) {
    // Keep leading // for UNC paths (e.g. //server/share/file -> dsh-resource://file/absolute///server/share/file or //...)
    return `dsh-resource://file/absolute/${encodeFileSegments(normalized)}`;
  }
  const stripped = normalized.replace(/^\/+/, '');
  return `dsh-resource://file/absolute/${encodeFileSegments(stripped)}`;
}

/**
 * Computes candidate `dsh-resource://file/...` addresses ordered by preference:
 * 1. If `sessionId` and `sessionCwd` are available and `absPath` lies inside `sessionCwd`,
 *    returns `dsh-resource://file/session/<sessionId>/<relativePath>` first.
 * 2. Always includes `dsh-resource://file/absolute/<absPath>` as a clean fallback
 *    (and as primary when outside `sessionCwd` or without a session).
 */
export function buildDshFileResourceAddresses(opts: {
  absPath: string;
  sessionId?: string | null;
  sessionCwd?: string | null;
}): string[] {
  const rawAbs = opts.absPath.trim();
  if (!rawAbs) return [];

  const addresses: string[] = [];
  const absPosix = normalizePosixSlashes(rawAbs);
  const sid = opts.sessionId?.trim() || '';
  const cwd = opts.sessionCwd?.trim() || '';

  if (sid && cwd) {
    const cwdPosix = normalizePosixSlashes(cwd);
    const caseInsensitive = isWindowsDrivePath(absPosix) || isWindowsDrivePath(cwdPosix);
    const cmpAbs = caseInsensitive ? absPosix.toLowerCase() : absPosix;
    const cmpCwd = caseInsensitive ? cwdPosix.toLowerCase() : cwdPosix;

    if (cmpAbs.startsWith(`${cmpCwd}/`)) {
      const rel = absPosix.slice(cwdPosix.length + 1);
      if (rel) {
        addresses.push(
          `dsh-resource://file/session/${encodeURIComponent(sid)}/${encodeFileSegments(rel)}`
        );
      }
    }
  }

  const absoluteUri = buildAbsoluteFileAddress(absPosix);
  if (!addresses.includes(absoluteUri)) {
    addresses.push(absoluteUri);
  }

  return addresses;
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
