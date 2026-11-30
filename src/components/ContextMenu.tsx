import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

export interface ContextMenuItem {
  id: string;
  label: string;
  hint?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  danger?: boolean;
  dividerBefore?: boolean;
  onSelect: () => void;
}

interface ActiveMenuState {
  x: number;
  y: number;
  items: ContextMenuItem[];
  title?: string;
}

interface WorkbenchContextMenuApi {
  openContextMenu: (
    event: React.MouseEvent,
    items: ContextMenuItem[],
    title?: string
  ) => void;
  openContextMenuAt: (
    x: number,
    y: number,
    items: ContextMenuItem[],
    title?: string
  ) => void;
  closeContextMenu: () => void;
}

const WorkbenchContextMenuContext = createContext<WorkbenchContextMenuApi | null>(null);

export function useWorkbenchContextMenu(): WorkbenchContextMenuApi {
  const ctx = useContext(WorkbenchContextMenuContext);
  if (ctx) return ctx;
  return {
    openContextMenu: () => {},
    openContextMenuAt: () => {},
    closeContextMenu: () => {},
  };
}

export const ContextMenuProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [menu, setMenu] = useState<ActiveMenuState | null>(null);
  const [coords, setCoords] = useState<{ left: number; top: number }>({ left: 0, top: 0 });
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeContextMenu = useCallback(() => {
    setMenu(null);
    setActiveIndex(-1);
  }, []);

  const openContextMenuAt = useCallback(
    (x: number, y: number, items: ContextMenuItem[], title?: string) => {
      if (items.length === 0) return;
      setMenu({ x, y, items, title });
      setCoords({ left: x, top: y });
      setActiveIndex(-1);
    },
    []
  );

  const openContextMenu = useCallback(
    (event: React.MouseEvent, items: ContextMenuItem[], title?: string) => {
      if (items.length === 0) return;
      event.preventDefault();
      event.stopPropagation();
      openContextMenuAt(event.clientX, event.clientY, items, title);
    },
    [openContextMenuAt]
  );

  // Measure menu and clamp inside viewport so it never clips inside narrow DSH sidebars
  useLayoutEffect(() => {
    if (!menu || !menuRef.current) return;
    const rect = menuRef.current.getBoundingClientRect();
    const pad = 8;
    const maxLeft = Math.max(pad, window.innerWidth - rect.width - pad);
    const maxTop = Math.max(pad, window.innerHeight - rect.height - pad);
    setCoords({
      left: Math.min(Math.max(pad, menu.x), maxLeft),
      top: Math.min(Math.max(pad, menu.y), maxTop),
    });
  }, [menu]);

  useEffect(() => {
    if (!menu) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        closeContextMenu();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeContextMenu();
        return;
      }

      const enabledIndices = menu.items
        .map((item, idx) => (item.disabled ? -1 : idx))
        .filter((idx) => idx !== -1);
      if (enabledIndices.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => {
          const curPos = enabledIndices.indexOf(prev);
          return enabledIndices[(curPos + 1) % enabledIndices.length];
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => {
          const curPos = enabledIndices.indexOf(prev);
          if (curPos <= 0) return enabledIndices[enabledIndices.length - 1];
          return enabledIndices[curPos - 1];
        });
      } else if (e.key === 'Enter' && activeIndex >= 0) {
        const chosen = menu.items[activeIndex];
        if (chosen && !chosen.disabled) {
          e.preventDefault();
          closeContextMenu();
          chosen.onSelect();
        }
      }
    };

    const handleDismiss = () => closeContextMenu();

    document.addEventListener('mousedown', handlePointerDown, true);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('resize', handleDismiss);
    window.addEventListener('blur', handleDismiss);
    window.addEventListener('scroll', handleDismiss, true);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown, true);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('resize', handleDismiss);
      window.removeEventListener('blur', handleDismiss);
      window.removeEventListener('scroll', handleDismiss, true);
    };
  }, [menu, activeIndex, closeContextMenu]);

  const portalNode =
    menu && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{
              position: 'fixed',
              left: `${coords.left}px`,
              top: `${coords.top}px`,
              zIndex: 99999,
            }}
            onContextMenu={(e) => e.preventDefault()}
            className="dsh-git-workbench-root min-w-[200px] max-w-[280px] rounded-md bg-[#2B2D30] border border-[#45484F] shadow-2xl py-1 text-xs text-[#DFE1E5] select-none"
          >
            {menu.title && (
              <div className="px-3 py-1.5 text-[10px] font-mono text-[#868A91] border-b border-[#393B40] truncate">
                {menu.title}
              </div>
            )}
            {menu.items.map((item, idx) => (
              <React.Fragment key={item.id}>
                {item.dividerBefore && idx > 0 && (
                  <div className="my-1 border-t border-[#393B40]" role="separator" />
                )}
                <button
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  onMouseEnter={() => {
                    if (!item.disabled) setActiveIndex(idx);
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (item.disabled) return;
                    closeContextMenu();
                    item.onSelect();
                  }}
                  className={`w-full px-3 py-1.5 flex items-center justify-between gap-2.5 text-left transition-colors ${
                    item.disabled
                      ? 'opacity-40 cursor-not-allowed text-[#6F737A]'
                      : activeIndex === idx
                      ? item.danger
                        ? 'bg-[#F75464]/20 text-[#FF8A95] cursor-pointer'
                        : 'bg-[#2E436E] text-white cursor-pointer'
                      : item.danger
                      ? 'text-[#F75464] hover:bg-[#F75464]/20 cursor-pointer'
                      : 'text-[#DFE1E5] hover:bg-[#2E436E] hover:text-white cursor-pointer'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="w-3.5 h-3.5 flex items-center justify-center shrink-0">
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.hint && (
                    <span className="text-[10px] font-mono text-[#868A91] shrink-0">
                      {item.hint}
                    </span>
                  )}
                </button>
              </React.Fragment>
            ))}
          </div>,
          document.body
        )
      : null;

  return (
    <WorkbenchContextMenuContext.Provider
      value={{ openContextMenu, openContextMenuAt, closeContextMenu }}
    >
      {children}
      {portalNode}
    </WorkbenchContextMenuContext.Provider>
  );
};
