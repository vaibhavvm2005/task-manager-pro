import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Search, ArrowDownUp, X, LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import Input from '../ui/Input';

const STATUS_TABS = [
  { key: 'all', label: 'All Tasks' },
  { key: 'pending', label: 'Pending' },
  { key: 'completed', label: 'Completed' },
];

const SORT_OPTIONS = [
  { key: 'latest', label: 'Latest First' },
  { key: 'oldest', label: 'Oldest First' },
  { key: 'title-asc', label: 'Title A–Z' },
  { key: 'title-desc', label: 'Title Z–A' },
];

/**
 * Filter bar with:
 * - View mode switcher (List vs. Kanban Grid)
 * - Sliding pill status tabs
 * - Search bar with shortcut indicator
 * - Custom sort dropdown
 */
const TaskFilters = ({
  status,
  setStatus,
  searchTerm,
  setSearchTerm,
  sortKey,
  setSortKey,
  viewMode = 'list',
  setViewMode,
}) => {
  const tabRefs = useRef({});
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const node = tabRefs.current[status];
    if (node) {
      setPillStyle({ left: node.offsetLeft, width: node.offsetWidth });
    }
  }, [status]);

  useEffect(() => {
    const handleResize = () => {
      const node = tabRefs.current[status];
      if (node) setPillStyle({ left: node.offsetLeft, width: node.offsetWidth });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [status]);

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      {/* Left side: Status tabs + View mode switcher */}
      <div className="flex items-center gap-3 overflow-x-auto pb-1 lg:pb-0 scrollbar-thin">
        {/* View Mode Switcher */}
        {setViewMode && (
          <div className="flex items-center rounded-xl border border-border/80 bg-panel2/70 p-1 backdrop-blur-md">
            <button
              onClick={() => setViewMode('list')}
              aria-label="List view"
              title="List View"
              className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs transition-all duration-200 ${
                viewMode === 'list'
                  ? 'bg-panel3 text-surface-50 shadow-sm border border-border/60'
                  : 'text-surface-50/50 hover:text-surface-50'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              aria-label="Kanban board view"
              title="Kanban Board View"
              className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs transition-all duration-200 ${
                viewMode === 'kanban'
                  ? 'bg-panel3 text-surface-50 shadow-sm border border-border/60'
                  : 'text-surface-50/50 hover:text-surface-50'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Sliding Pill Status Tabs */}
        <div className="relative flex rounded-xl border border-border/80 bg-panel2/70 p-1 backdrop-blur-md">
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-1 rounded-lg bg-accent-gradient shadow-glow transition-[left,width] duration-300 ease-out"
            style={{ left: pillStyle.left, width: pillStyle.width }}
          />
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.key}
              ref={(el) => (tabRefs.current[tab.key] = el)}
              onClick={() => setStatus(tab.key)}
              aria-pressed={status === tab.key}
              className={`relative z-10 rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap ${
                status === tab.key ? 'text-white' : 'text-surface-50/55 hover:text-surface-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Right side: Search bar & Sort dropdown */}
      <div className="flex flex-1 items-center gap-2.5 lg:max-w-md">
        <div className="relative flex-1">
          <Input
            icon={Search}
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search tasks"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-md text-surface-50/40 hover:bg-panel3 hover:text-surface-50 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="relative shrink-0">
          <ArrowDownUp className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-surface-50/40" />
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value)}
            aria-label="Sort tasks"
            className="h-11 cursor-pointer appearance-none rounded-xl border border-border/80 bg-panel2/80 pl-9 pr-8 text-xs font-semibold text-surface-50 transition-all duration-200 focus-visible:outline-none focus:border-accent-via/60 hover:border-surface-50/20 backdrop-blur-md"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.key} value={opt.key} className="bg-panel2 font-medium">
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default TaskFilters;
