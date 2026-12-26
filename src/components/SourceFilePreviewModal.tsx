import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  FileCode2,
  Loader2,
  X,
} from 'lucide-react';
import { gitBridge, RepoFileContentResponse } from '../api/gitBridge';
import { copyTextToClipboard } from '../utils/dshFileUri';

interface SourceFilePreviewModalProps {
  bridge: typeof gitBridge;
  isOpen: boolean;
  repoId: string | null;
  repoName: string;
  filePath: string | null;
  refHash?: string;
  highlightLine?: number;
  onClose: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const SourceFilePreviewModal: React.FC<SourceFilePreviewModalProps> = ({
  bridge,
  isOpen,
  repoId,
  repoName,
  filePath,
  refHash,
  highlightLine,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileData, setFileData] = useState<RepoFileContentResponse | null>(null);
  const [activeRef, setActiveRef] = useState<string | undefined>(refHash);
  const [copied, setCopied] = useState<'path' | 'content' | null>(null);
  const targetLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveRef(refHash);
  }, [refHash, filePath, repoId, isOpen]);

  useEffect(() => {
    if (!isOpen || !repoId || !filePath) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setFileData(null);

    bridge
      .readRepoFile(repoId, filePath, activeRef)
      .then((res) => {
        if (!cancelled) setFileData(res);
      })
      .catch((err) => {
        if (!cancelled) setError((err as Error).message || '读取源文件失败');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [bridge, isOpen, repoId, filePath, activeRef]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (fileData && highlightLine && targetLineRef.current) {
      targetLineRef.current.scrollIntoView({ block: 'center', behavior: 'auto' });
    }
  }, [fileData, highlightLine]);

  if (!isOpen || !filePath) return null;

  const lines = fileData?.content ? fileData.content.split(/\r?\n/) : [];

  const handleCopy = async (kind: 'path' | 'content', text: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(kind);
      setTimeout(() => setCopied((prev) => (prev === kind ? null : prev)), 1600);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[84vh] bg-[#2B2D30] border border-[#393B40] rounded-md shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 py-2.5 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <FileCode2 className="w-4 h-4 text-[#548AF7] shrink-0" />
            <span className="text-xs font-medium text-[#9DA0A8] shrink-0">{repoName}</span>
            <span className="text-[#4E5157] shrink-0">/</span>
            <span
              className="text-xs font-mono font-semibold text-[#DFE1E5] truncate"
              title={fileData?.absPath || filePath}
            >
              {filePath}
            </span>
            {activeRef && (
              <span className="px-1.5 py-0.5 rounded bg-[#2E436E] border border-[#3574F0] text-[10px] font-mono text-white shrink-0">
                @{activeRef.slice(0, 8)}
              </span>
            )}
            {fileData?.exists && !fileData.isBinary && (
              <span className="text-[11px] font-mono text-[#868A91] shrink-0">
                {fileData.lineCount} 行 · {formatBytes(fileData.size)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => void handleCopy('path', fileData?.absPath || filePath)}
              className="h-7 px-2 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer"
            >
              {copied === 'path' ? (
                <Check className="w-3 h-3 text-[#57965C]" />
              ) : (
                <Copy className="w-3 h-3 text-[#868A91]" />
              )}
              <span>复制路径</span>
            </button>
            {fileData?.exists && !fileData.isBinary && (
              <button
                type="button"
                onClick={() => void handleCopy('content', fileData.content)}
                className="h-7 px-2 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer"
              >
                {copied === 'content' ? (
                  <Check className="w-3 h-3 text-[#57965C]" />
                ) : (
                  <Copy className="w-3 h-3 text-[#868A91]" />
                )}
                <span>复制源码</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded hover:bg-[#393B40] text-[#868A91] hover:text-white cursor-pointer"
              title="关闭 (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-auto bg-[#1E1F22] font-mono text-[12px] leading-5">
          {loading ? (
            <div className="h-full flex items-center justify-center gap-2 text-xs font-sans text-[#9DA0A8]">
              <Loader2 className="w-4 h-4 text-[#3574F0] animate-spin" />
              <span>正在读取源文件...</span>
            </div>
          ) : error ? (
            <div className="h-full flex flex-col items-center justify-center gap-2 p-6 text-xs font-sans text-[#F75464]">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          ) : !fileData?.exists ? (
            <div className="h-full flex flex-col items-center justify-center gap-3 p-6 text-xs font-sans text-[#9DA0A8]">
              <AlertCircle className="w-5 h-5 text-[#E0A545]" />
              <div>
                {activeRef
                  ? `该文件在提交 ${activeRef.slice(0, 8)} 中不存在或已被删除。`
                  : '该文件在当前工作区已删除或不存在。'}
              </div>
              {!activeRef && (
                <button
                  type="button"
                  onClick={() => setActiveRef('HEAD')}
                  className="h-7 px-3 rounded bg-[#3574F0] hover:bg-[#4682FA] text-white text-xs cursor-pointer"
                >
                  查看 HEAD 版本源码
                </button>
              )}
            </div>
          ) : fileData.isBinary ? (
            <div className="h-full flex flex-col items-center justify-center gap-2 p-6 text-xs font-sans text-[#9DA0A8]">
              <FileCode2 className="w-5 h-5 text-[#868A91]" />
              <div>该文件为二进制文件 ({formatBytes(fileData.size)})，无法以纯文本预览。</div>
            </div>
          ) : (
            <div className="py-2">
              {fileData.truncated && (
                <div className="mx-3 mb-2 px-3 py-1.5 rounded bg-[#3A311D]/60 border border-[#E0A545]/40 text-[11px] font-sans text-[#E0A545]">
                  文件较大 ({formatBytes(fileData.size)})，当前仅预览前 2MB 内容。
                </div>
              )}
              {lines.map((line, i) => {
                const lineNum = i + 1;
                const isTarget = highlightLine === lineNum;
                return (
                  <div
                    key={i}
                    ref={isTarget ? targetLineRef : undefined}
                    className={`flex ${
                      isTarget ? 'bg-[#2E436E]/65' : 'hover:bg-[#26282E]'
                    }`}
                  >
                    <span className="w-12 text-right pr-3 text-[#6F737A] select-none tabular-nums shrink-0 border-r border-[#2F3136]">
                      {lineNum}
                    </span>
                    <span className="px-3 text-[#DFE1E5] whitespace-pre">{line}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
