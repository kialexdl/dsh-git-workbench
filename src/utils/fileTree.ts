import { GitFileChange } from '../types/git';

export interface FileTreeDirNode {
  /** Stable key scoped to the directory fullPath (relative POSIX path) */
  path: string;
  /** Compact display label, e.g. "src/components/pycharm" when middle dirs only contain a single subdir */
  label: string;
  dirs: FileTreeDirNode[];
  files: GitFileChange[];
  /** All descendant files (including direct files and nested subdirectory files) */
  allFiles: GitFileChange[];
}

interface MutableDirNode {
  name: string;
  path: string;
  dirs: Map<string, MutableDirNode>;
  files: GitFileChange[];
}

function finalizeNode(node: MutableDirNode): FileTreeDirNode {
  let curr = node;
  const labelParts = [curr.name];

  // Compact empty middle directories (IDE-style "Compact Middle Packages")
  while (curr.files.length === 0 && curr.dirs.size === 1) {
    const onlyChild = curr.dirs.values().next().value as MutableDirNode;
    labelParts.push(onlyChild.name);
    curr = onlyChild;
  }

  const dirs = Array.from(curr.dirs.values())
    .map(finalizeNode)
    .sort((a, b) => a.label.localeCompare(b.label));

  const files = [...curr.files].sort((a, b) => {
    const nameA = a.path.split('/').pop() ?? a.path;
    const nameB = b.path.split('/').pop() ?? b.path;
    return nameA.localeCompare(nameB);
  });

  const allFiles: GitFileChange[] = [];
  for (const d of dirs) {
    allFiles.push(...d.allFiles);
  }
  allFiles.push(...files);

  return {
    path: curr.path,
    label: labelParts.join('/'),
    dirs,
    files,
    allFiles,
  };
}

/**
 * Groups a list of GitFileChange entries into a hierarchical directory tree
 * with empty middle directories compacted (e.g. `src/components/ui`).
 * Root-level files (without `/`) are returned in `rootFiles`.
 */
export function buildCompactDirectoryTree(files: GitFileChange[]): {
  dirs: FileTreeDirNode[];
  rootFiles: GitFileChange[];
} {
  const rootDirs = new Map<string, MutableDirNode>();
  const rootFiles: GitFileChange[] = [];

  for (const file of files) {
    const normalized = file.path.replace(/\\/g, '/').replace(/^\/+/, '');
    const segments = normalized.split('/').filter(Boolean);
    if (segments.length <= 1) {
      rootFiles.push(file);
      continue;
    }

    const dirSegments = segments.slice(0, -1);
    let currentMap = rootDirs;
    let currentPath = '';
    let targetDir: MutableDirNode | null = null;

    for (const seg of dirSegments) {
      currentPath = currentPath ? `${currentPath}/${seg}` : seg;
      let existing = currentMap.get(seg);
      if (!existing) {
        existing = {
          name: seg,
          path: currentPath,
          dirs: new Map(),
          files: [],
        };
        currentMap.set(seg, existing);
      }
      targetDir = existing;
      currentMap = existing.dirs;
    }

    if (targetDir) {
      targetDir.files.push(file);
    }
  }

  const dirs = Array.from(rootDirs.values())
    .map(finalizeNode)
    .sort((a, b) => a.label.localeCompare(b.label));

  rootFiles.sort((a, b) => a.path.localeCompare(b.path));

  return { dirs, rootFiles };
}
