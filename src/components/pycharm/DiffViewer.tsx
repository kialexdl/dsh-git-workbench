import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Columns2,
  FileCode2,
  GitMerge,
  RotateCcw,
  Rows3,
} from 'lucide-react';
import { CommitFileEntry, GitFileChange } from '../../types/git';

interface DiffViewerProps {
  title: string;
  file: GitFileChange | CommitFileEntry | null;
  isWorkingTree: boolean;
  onToggleHunkStage?: (fileId: string, hunkId: string) => void;
  onRollbackHunk?: (fileId: string, hunkId: string) => void;
  onResolveConflict?: (fileId: string, resolvedLines: string[]) => void;
  onOpenSourceFile?: (filePath: string, line?: number) => void;
  onBack?: () => void;
  backLabel?: string;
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

export const DiffViewer: React.FC<DiffViewerProps> = ({
  title,
  file,
  isWorkingTree,
  onToggleHunkStage,
  onRollbackHunk,
  onResolveConflict,
  onOpenSourceFile,
  onBack,
  backLabel,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const [viewModeOverride, setViewModeOverride] = useState<'unified' | 'split' | null>(null);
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
    if (conflict) {
      setResultDraft(conflict.resultLines.join('\n'));
    }
  }, [conflict, gitFile?.id]);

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
            className="h-7 px-2.5 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-xs text-[#DFE1E5] flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{backLabel || '返回'}</span>
          </button>
        )}
        <div>从 Changelist 或 Git Log 文件树中选择文件以查看 Diff 对比</div>
      </div>
    );
  }

  // Three-Way Merge Conflict Resolver when conflicted file is selected
  if (gitFile && conflict && !conflict.resolved) {
    const narrowConflict = containerWidth > 0 && containerWidth < 720;
    return (
      <div ref={containerRef} className="h-full flex flex-col bg-[#1E1F22] min-h-0">
        {/* Conflict Header */}
        <div className="px-3 py-2 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="h-6 px-2 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>{backLabel || '返回'}</span>
              </button>
            )}
            <AlertTriangle className="w-4 h-4 text-[#F75464] shrink-0" />
            <span className="text-xs font-mono font-medium text-[#DFE1E5] truncate">
              {file.path}
            </span>
            <span className="text-[11px] text-[#F75464] whitespace-nowrap">
              三方冲突解决 (Local | Result | Remote)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            {onOpenSourceFile && (
              <button
                type="button"
                onClick={() => onOpenSourceFile(file.path)}
                title="使用文件查看器打开源文件"
                className="h-6 px-2 rounded bg-[#1E1F22] hover:bg-[#3574F0] border border-[#393B40] text-[11px] text-[#DFE1E5] hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <FileCode2 className="w-3 h-3" />
                <span>查看源文件</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setResultDraft(conflict.localLines.join('\n'))}
              className="h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#548AF7] cursor-pointer"
            >
              全部采纳 Local
            </button>
            <button
              type="button"
              onClick={() => setResultDraft(conflict.remoteLines.join('\n'))}
              className="h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#57965C] cursor-pointer"
            >
              全部采纳 Remote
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
              className="h-6 px-2 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#E0A545] cursor-pointer"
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
          <div className={`flex flex-col bg-[#1B1C1F] ${narrowConflict ? 'min-h-[180px]' : 'min-h-0'}`}>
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
      {/* Diff Header */}
      <div className="px-3 py-1.5 border-b border-[#393B40] bg-[#26282E] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="h-6 px-2 rounded bg-[#1E1F22] hover:bg-[#393B40] border border-[#393B40] text-[11px] text-[#DFE1E5] flex items-center gap-1 cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>{backLabel || '返回'}</span>
            </button>
          )}
          <span className="text-[11px] text-[#868A91] shrink-0">{title}</span>
          <span className="text-[#4E5157] shrink-0" aria-hidden="true">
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

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {onOpenSourceFile && (
            <button
              type="button"
              onClick={() => onOpenSourceFile(file.path, firstChangedLine)}
              title={
                firstChangedLine
                  ? `在文件查看器中打开源文件 (定位到第 ${firstChangedLine} 行)`
                  : '在文件查看器中打开源文件'
              }
              className="h-6 px-2 rounded bg-[#1E1F22] hover:bg-[#3574F0] border border-[#393B40] text-[11px] text-[#DFE1E5] hover:text-white flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <FileCode2 className="w-3 h-3" />
              <span>查看源文件</span>
            </button>
          )}
          <div className="flex items-center gap-1 p-0.5 rounded bg-[#1E1F22] border border-[#393B40] shrink-0">
            <button
              type="button"
              onClick={() => setViewModeOverride('split')}
              className={`px-2 py-0.5 rounded text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                viewMode === 'split'
                  ? 'bg-[#2E436E] text-white'
                  : 'text-[#868A91] hover:text-white'
              }`}
            >
              <Columns2 className="w-3 h-3" />
              <span>分栏对比</span>
            </button>
            <button
              type="button"
              onClick={() => setViewModeOverride('unified')}
              className={`px-2 py-0.5 rounded text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                viewMode === 'unified'
                  ? 'bg-[#2E436E] text-white'
                  : 'text-[#868A91] hover:text-white'
              }`}
            >
              <Rows3 className="w-3 h-3" />
              <span>统一视图</span>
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
          file.hunks.map((hunk) => (
            <div key={hunk.id} className="border-b border-[#323438]">
              {/* Hunk Toolbar */}
              <div className="px-3 py-1 bg-[#26282E] border-y border-[#323438] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#868A91]">
                <span className="truncate max-w-full">{hunk.header}</span>
                {isWorkingTree && gitFile && (
                  <div className="flex items-center gap-1.5 shrink-0 font-sans">
                    <button
                      type="button"
                      onClick={() => onToggleHunkStage?.(gitFile.id, hunk.id)}
                      className={`px-2 py-0.5 rounded border text-[11px] cursor-pointer whitespace-nowrap ${
                        hunk.staged
                          ? 'bg-[#57965C]/15 border-[#57965C]/40 text-[#57965C]'
                          : 'bg-[#2B2D30] border-[#393B40] text-[#DFE1E5] hover:bg-[#393B40]'
                      }`}
                    >
                      {hunk.staged ? '已暂存 Hunk (点击取消)' : '暂存此 Hunk'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRollbackHunk?.(gitFile.id, hunk.id)}
                      title="回滚该代码块至 HEAD"
                      className="px-2 py-0.5 rounded bg-[#2B2D30] hover:bg-[#393B40] border border-[#393B40] text-[#9DA0A8] hover:text-[#F75464] flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>回滚 Hunk</span>
                    </button>
                  </div>
                )}
              </div>

              {viewMode === 'unified' ? (
                <div>
                  {hunk.lines.map((line, idx) => (
                    <div
                      key={idx}
                      className={`flex ${
                        line.type === 'add'
                          ? 'bg-[#294436]/55'
                          : line.type === 'del'
                          ? 'bg-[#48272B]/55'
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
                      <span className="px-2 text-[#DFE1E5] whitespace-pre">{line.content}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="divide-y divide-[#2B2D30]/40">
                  {hunk.lines.map((line, idx) => {
                    const showLeft = line.type === 'context' || line.type === 'del';
                    const showRight = line.type === 'context' || line.type === 'add';
                    return (
                      <div key={idx} className="grid grid-cols-2 divide-x divide-[#323438]">
                        {/* Left (Before) */}
                        <div
                          className={`flex min-w-0 ${
                            line.type === 'del' ? 'bg-[#48272B]/55' : ''
                          }`}
                        >
                          <span className="w-10 text-right pr-2 text-[#6F737A] select-none tabular-nums shrink-0 border-r border-[#323438]">
                            {showLeft ? line.oldLine ?? '' : ''}
                          </span>
                          <span className="px-2 text-[#DFE1E5] whitespace-pre overflow-x-auto">
                            {showLeft ? line.content : ''}
                          </span>
                        </div>
                        {/* Right (After) */}
                        <div
                          className={`flex min-w-0 ${
                            line.type === 'add' ? 'bg-[#294436]/55' : ''
                          }`}
                        >
                          <span className="w-10 text-right pr-2 text-[#6F737A] select-none tabular-nums shrink-0 border-r border-[#323438]">
                            {showRight ? line.newLine ?? '' : ''}
                          </span>
                          <span className="px-2 text-[#DFE1E5] whitespace-pre overflow-x-auto">
                            {showRight ? line.content : ''}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
