import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUp,
  Check,
  Folder,
  FolderGit2,
  FolderOpen,
  FolderSearch,
  Loader2,
  Sparkles,
  X,
} from 'lucide-react';
import { FsBrowseResponse, gitBridge, ScannedRepoCandidate } from '../api/gitBridge';
import { Workspace } from '../types/git';

interface WorkspaceBindModalProps {
  isOpen: boolean;
  defaultRootPath?: string;
  onClose: () => void;
  onBindWorkspace: (ws: Workspace) => void;
  onInitDemoWorkspace: () => Promise<void>;
}

export const WorkspaceBindModal: React.FC<WorkspaceBindModalProps> = ({
  isOpen,
  defaultRootPath = '',
  onClose,
  onBindWorkspace,
  onInitDemoWorkspace,
}) => {
  const [name, setName] = useState('');
  const [rootPath, setRootPath] = useState(defaultRootPath);
  const [description, setDescription] = useState('');
  const [scanDepth, setScanDepth] = useState(2);
  const [autoFetchSec, setAutoFetchSec] = useState(120);

  const [browserOpen, setBrowserOpen] = useState(false);
  const [browserLoading, setBrowserLoading] = useState(false);
  const [browseData, setBrowseData] = useState<FsBrowseResponse | null>(null);

  const [scanned, setScanned] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [binding, setBinding] = useState(false);
  const [initializingDemo, setInitializingDemo] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [candidates, setCandidates] = useState<ScannedRepoCandidate[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    if (!rootPath && defaultRootPath) {
      setRootPath(defaultRootPath);
      const base = defaultRootPath.split(/[\\/]/).filter(Boolean).pop();
      if (base && !name) setName(base);
    }
  }, [isOpen, defaultRootPath]);

  if (!isOpen) return null;

  const loadDirectory = async (dir?: string) => {
    setBrowserLoading(true);
    setErrorMsg(null);
    try {
      const res = await gitBridge.browseFs(dir);
      setBrowseData(res);
      if (!rootPath) {
        setRootPath(res.currentDir);
      }
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setBrowserLoading(false);
    }
  };

  const handleToggleBrowser = () => {
    const next = !browserOpen;
    setBrowserOpen(next);
    if (next) {
      void loadDirectory(rootPath.trim() || defaultRootPath || undefined);
    }
  };

  const handleScanPath = async (targetPath: string) => {
    const trimmed = targetPath.trim();
    if (!trimmed) return;
    setScanning(true);
    setErrorMsg(null);
    try {
      const res = await gitBridge.scanWorkspace(trimmed, scanDepth);
      setCandidates(res.repos);
      setScanned(true);
      if (!name.trim()) {
        const base = trimmed.split(/[\\/]/).filter(Boolean).pop();
        if (base) setName(base);
      }
      if (res.repos.length === 0) {
        setErrorMsg(`在目录 ${trimmed} (深度 ${scanDepth} 层) 下未扫描到 .git 仓库`);
      }
    } catch (err) {
      setCandidates([]);
      setScanned(false);
      setErrorMsg((err as Error).message);
    } finally {
      setScanning(false);
    }
  };

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rootPath.trim()) {
      setErrorMsg('请输入或浏览选择一个本地目录');
      return;
    }
    setErrorMsg(null);
    setBinding(true);
    try {
      const selectedRepos = scanned
        ? candidates.filter((c) => c.selected).map((c) => ({ name: c.name, path: c.path }))
        : [];

      const fallbackName =
        rootPath.trim().split(/[\\/]/).filter(Boolean).pop() || '新建 DSH 工作区';

      const res = await gitBridge.bindWorkspace({
        name: name.trim() || fallbackName,
        rootPath: rootPath.trim(),
        scanDepth,
        autoFetchSec,
        description: description.trim() || `${rootPath.trim()} 本地工作区`,
        repos: selectedRepos,
      });
      if (res.workspace.repos.length === 0) {
        setErrorMsg('所选目录下未发现任何 .git 仓库，请调整扫描深度或选择包含 Git 仓库的目录');
        setBinding(false);
        return;
      }
      onBindWorkspace(res.workspace);
      onClose();
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setBinding(false);
    }
  };

  const handleCreateRealDemo = async () => {
    setErrorMsg(null);
    setInitializingDemo(true);
    try {
      await onInitDemoWorkspace();
      onClose();
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setInitializingDemo(false);
    }
  };

  const selectedCount = candidates.filter((c) => c.selected).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-2xl max-h-[92vh] bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl overflow-hidden flex flex-col">
        <div className="px-4 py-3 border-b border-[#393B40] flex items-center justify-between bg-[#26282E] shrink-0">
          <h2 className="text-sm font-semibold text-[#DFE1E5]">绑定本地 Git 工作区</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleConfirm} className="p-4 space-y-3.5 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#9DA0A8] mb-1.5">
                工作区名称
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="默认取目录名..."
                className="w-full h-8 px-2.5 rounded bg-[#1E1F22] border border-[#393B40] text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#9DA0A8] mb-1.5">
                目录扫描深度 & Fetch 周期
              </label>
              <div className="flex items-center gap-2">
                <select
                  value={scanDepth}
                  onChange={(e) => setScanDepth(Number(e.target.value))}
                  className="h-8 px-2 rounded bg-[#1E1F22] border border-[#393B40] text-xs text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
                >
                  <option value={1}>深度 1 层</option>
                  <option value={2}>深度 2 层</option>
                  <option value={3}>深度 3 层</option>
                  <option value={4}>深度 4 层</option>
                </select>
                <select
                  value={autoFetchSec}
                  onChange={(e) => setAutoFetchSec(Number(e.target.value))}
                  className="h-8 px-2 flex-1 rounded bg-[#1E1F22] border border-[#393B40] text-xs text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
                >
                  <option value={60}>每 1 分钟自动监听/同步</option>
                  <option value={120}>每 2 分钟自动监听/同步</option>
                  <option value={180}>每 3 分钟自动监听/同步</option>
                  <option value={300}>每 5 分钟自动监听/同步</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#9DA0A8] mb-1.5">
              本地根目录路径 (单仓库目录或包含多个 Git 仓库的父目录)
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                required
                value={rootPath}
                onChange={(e) => {
                  setRootPath(e.target.value);
                  setScanned(false);
                  setErrorMsg(null);
                }}
                placeholder="例如 D:\Code\project 或 /path/to/repos"
                className="flex-1 min-w-[180px] h-8 px-2.5 rounded bg-[#1E1F22] border border-[#393B40] text-xs font-mono text-[#DFE1E5] focus:outline-none focus:border-[#3574F0]"
              />
              <button
                type="button"
                onClick={handleToggleBrowser}
                className={`h-8 px-2.5 rounded border text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  browserOpen
                    ? 'bg-[#2E436E] border-[#3574F0] text-white'
                    : 'bg-[#1E1F22] hover:bg-[#26282E] border-[#393B40] text-[#DFE1E5]'
                }`}
              >
                <FolderOpen className="w-3.5 h-3.5 text-[#E0A545]" />
                <span>浏览目录</span>
              </button>
              <button
                type="button"
                disabled={scanning}
                onClick={() => handleScanPath(rootPath)}
                className="h-8 px-3 rounded bg-[#1E1F22] hover:bg-[#26282E] border border-[#393B40] disabled:opacity-50 text-xs font-medium text-[#DFE1E5] flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {scanning ? (
                  <Loader2 className="w-3.5 h-3.5 text-[#3574F0] animate-spin" />
                ) : (
                  <FolderSearch className="w-3.5 h-3.5 text-[#3574F0]" />
                )}
                <span>{scanning ? '扫描中...' : '扫描 .git 仓库'}</span>
              </button>
            </div>
          </div>

          {/* Built-in Local Filesystem Folder Browser */}
          {browserOpen && (
            <div className="border border-[#3574F0]/50 rounded bg-[#1E1F22] overflow-hidden">
              <div className="px-3 py-2 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1">
                  {(browseData?.roots ?? []).map((rt) => (
                    <button
                      key={rt}
                      type="button"
                      onClick={() => loadDirectory(rt)}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono border cursor-pointer ${
                        browseData?.currentDir === rt
                          ? 'bg-[#2E436E] border-[#3574F0] text-white'
                          : 'bg-[#1E1F22] border-[#393B40] text-[#9DA0A8] hover:text-white'
                      }`}
                    >
                      {rt}
                    </button>
                  ))}
                </div>
                {browseData?.parentDir && (
                  <button
                    type="button"
                    onClick={() => loadDirectory(browseData.parentDir!)}
                    className="px-2 py-0.5 rounded bg-[#1E1F22] hover:bg-[#2B2D30] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowUp className="w-3 h-3" />
                    <span>上级目录</span>
                  </button>
                )}
              </div>

              <div className="px-3 py-1.5 border-b border-[#323438] flex items-center justify-between gap-2 text-[11px]">
                <span className="font-mono text-[#DFE1E5] truncate">
                  {browseData?.currentDir || '加载中...'}
                </span>
                {browseData && (
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = browseData.currentDir;
                      setRootPath(chosen);
                      const base = chosen.split(/[\\/]/).filter(Boolean).pop();
                      if (base && !name.trim()) setName(base);
                      setBrowserOpen(false);
                      void handleScanPath(chosen);
                    }}
                    className="px-2 py-0.5 rounded bg-[#3574F0] hover:bg-[#4682FA] text-white shrink-0 cursor-pointer"
                  >
                    选择此目录并扫描
                  </button>
                )}
              </div>

              <div className="max-h-40 overflow-y-auto divide-y divide-[#2B2D30]">
                {browserLoading ? (
                  <div className="p-4 text-center text-xs text-[#868A91]">正在读取本机目录...</div>
                ) : !browseData || browseData.entries.length === 0 ? (
                  <div className="p-4 text-center text-xs text-[#6F737A]">该目录下无子文件夹</div>
                ) : (
                  browseData.entries.map((entry) => (
                    <div
                      key={entry.path}
                      onClick={() => loadDirectory(entry.path)}
                      className="px-3 py-1.5 flex items-center justify-between gap-2 text-xs hover:bg-[#26282E] cursor-pointer"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {entry.isGitRepo ? (
                          <FolderGit2 className="w-3.5 h-3.5 text-[#57965C] shrink-0" />
                        ) : (
                          <Folder className="w-3.5 h-3.5 text-[#868A91] shrink-0" />
                        )}
                        <span className="font-mono text-[#DFE1E5] truncate">{entry.name}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {entry.isGitRepo && (
                          <span className="text-[10px] font-mono text-[#57965C]">.git 仓库</span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setRootPath(entry.path);
                            setName(entry.name);
                            setBrowserOpen(false);
                            void handleScanPath(entry.path);
                          }}
                          className="px-1.5 py-0.5 rounded bg-[#2B2D30] hover:bg-[#3574F0] text-[10px] text-[#9DA0A8] hover:text-white cursor-pointer"
                        >
                          选中
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#9DA0A8] mb-1.5">
              工作区描述 (可选)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="例如：核心微服务多仓库工作区"
              className="w-full h-8 px-2.5 rounded bg-[#1E1F22] border border-[#393B40] text-xs text-[#DFE1E5] placeholder:text-[#6F737A] focus:outline-none focus:border-[#3574F0]"
            />
          </div>

          {errorMsg && (
            <div className="px-3 py-2 rounded bg-[#48272B]/70 border border-[#F75464]/40 text-xs text-[#F75464] flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Discovered Repos List */}
          <div className="border border-[#393B40] rounded bg-[#1E1F22]">
            <div className="px-3 py-2 border-b border-[#393B40] flex items-center justify-between text-xs text-[#9DA0A8]">
              <span>
                {scanned
                  ? `已发现 ${candidates.length} 个真实 Git 仓库`
                  : '点击「扫描 .git 仓库」预览仓库列表，或直接确认绑定'}
              </span>
              {scanned && (
                <span className="font-mono tabular-nums text-[#57965C]">
                  已选中 {selectedCount}
                </span>
              )}
            </div>
            <div className="divide-y divide-[#323438] max-h-36 overflow-y-auto">
              {candidates.length === 0 ? (
                <div className="px-3 py-4 text-xs text-[#6F737A] text-center">
                  尚未扫描到仓库；也可点击左下角生成一套真实的本地 Bare Remote 多仓库测试工作区。
                </div>
              ) : (
                candidates.map((item, idx) => (
                  <label
                    key={item.path}
                    className="px-3 py-2 flex items-center justify-between gap-3 text-xs hover:bg-[#26282E] cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <input
                        type="checkbox"
                        checked={item.selected}
                        onChange={() => {
                          setCandidates((prev) =>
                            prev.map((c, i) => (i === idx ? { ...c, selected: !c.selected } : c))
                          );
                        }}
                        className="rounded border-[#4E5157] bg-[#1E1F22] accent-[#3574F0]"
                      />
                      <div className="min-w-0">
                        <div className="font-medium text-[#DFE1E5] truncate">{item.name}</div>
                        <div className="text-[11px] font-mono text-[#6F737A] truncate">
                          {item.path}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-[#548AF7] shrink-0">
                      {item.branch}
                    </span>
                  </label>
                ))
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#393B40]">
            <button
              type="button"
              disabled={initializingDemo}
              onClick={handleCreateRealDemo}
              className="h-8 px-3 rounded bg-[#1E1F22] hover:bg-[#26282E] border border-[#393B40] disabled:opacity-50 text-xs font-medium text-[#548AF7] flex items-center gap-1.5 cursor-pointer"
            >
              {initializingDemo ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              <span>{initializingDemo ? '生成中...' : '初始化真实 Git 测试工作区'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="h-8 px-3 rounded bg-[#1E1F22] hover:bg-[#26282E] border border-[#393B40] text-xs font-medium text-[#DFE1E5] cursor-pointer"
              >
                取消
              </button>
              <button
                type="submit"
                disabled={binding || (scanned && selectedCount === 0)}
                className="h-8 px-4 rounded bg-[#3574F0] hover:bg-[#4682FA] disabled:opacity-50 text-xs font-medium text-white flex items-center gap-1.5 cursor-pointer"
              >
                {binding ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Check className="w-3.5 h-3.5" />
                )}
                <span>{binding ? '绑定中...' : '确认绑定工作区'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
