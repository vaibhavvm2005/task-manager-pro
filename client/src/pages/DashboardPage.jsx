import { useState, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Plus,
  Sparkles,
  LayoutGrid,
  List,
  Grid,
  Calendar,
  GitCommit,
} from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import StatsBar from '../components/task/StatsBar';
import TaskFilters from '../components/task/TaskFilters';
import KanbanView from '../components/task/KanbanView';
import ListView from '../components/task/ListView';
import GridView from '../components/task/GridView';
import CalendarView from '../components/task/CalendarView';
import TimelineView from '../components/task/TimelineView';
import EmptyState from '../components/ui/EmptyState';
import Pagination from '../components/ui/Pagination';
import { TaskCardSkeleton, KanbanSkeleton } from '../components/ui/Skeleton';
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut';

const VIEW_MODES = [
  { key: 'kanban', label: 'Kanban Board', icon: LayoutGrid },
  { key: 'list', label: 'List View', icon: List },
  { key: 'grid', label: 'Grid Cards', icon: Grid },
  { key: 'calendar', label: 'Calendar', icon: Calendar },
  { key: 'timeline', label: 'Timeline Gantt', icon: GitCommit },
];

const DashboardPage = () => {
  const { openCreateTask } = useOutletContext() || {};
  const {
    tasks,
    stats,
    isLoading,
    status,
    setStatus,
    searchTerm,
    setSearchTerm,
    sortKey,
    setSortKey,
    page,
    setPage,
    totalPages,
    isFiltering,
    toggleComplete,
    setSelectedTask,
  } = useTasks();

  const [viewMode, setViewMode] = useState('kanban');
  const [showCelebration, setShowCelebration] = useState(false);

  useKeyboardShortcut('n', () => {
    if (openCreateTask) openCreateTask();
  });

  const handleToggleComplete = useCallback(
    async (task) => {
      const willComplete = !task.completed;
      if (willComplete) {
        setShowCelebration(true);
        setTimeout(() => setShowCelebration(false), 1400);
      }
      await toggleComplete(task);
    },
    [toggleComplete]
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Celebration Particle Badge */}
      {showCelebration && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
          <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-6 py-3 backdrop-blur-xl animate-scale-in shadow-glow">
            <Sparkles className="h-5 w-5 text-emerald-400 animate-spin" />
            <span className="font-display text-sm font-bold text-emerald-300">Task Accomplished! 🎉</span>
          </div>
        </div>
      )}

      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Linear <span className="text-gradient">Workspace</span>
            </h1>
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <p className="mt-1 text-xs text-slate-400">
            High-velocity project execution. Press{' '}
            <kbd className="rounded-md border border-slate-800 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
              N
            </kbd>{' '}
            for quick creation or{' '}
            <kbd className="rounded-md border border-slate-800 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
              ⌘K
            </kbd>{' '}
            for commands.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Mode Pills Switcher */}
          <div className="flex items-center rounded-2xl border border-slate-800 bg-slate-900/80 p-1 backdrop-blur-md">
            {VIEW_MODES.map((mode) => {
              const Icon = mode.icon;
              return (
                <button
                  key={mode.key}
                  onClick={() => setViewMode(mode.key)}
                  title={mode.label}
                  aria-label={mode.label}
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                    viewMode === mode.key
                      ? 'bg-indigo-600 text-white shadow-glow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden lg:inline">{mode.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={openCreateTask}
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-xs font-bold text-white shadow-glow hover:brightness-110 active:scale-95 transition-all"
          >
            <Plus className="h-4 w-4" /> New Task
          </button>
        </div>
      </div>

      {/* Telemetry Stats */}
      <StatsBar stats={stats} />

      {/* Filters Bar */}
      <TaskFilters
        status={status}
        setStatus={setStatus}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortKey={sortKey}
        setSortKey={setSortKey}
      />

      {/* Main View Renderer */}
      {isLoading ? (
        viewMode === 'kanban' ? (
          <KanbanSkeleton />
        ) : (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <TaskCardSkeleton key={i} />
            ))}
          </div>
        )
      ) : tasks.length === 0 ? (
        <EmptyState
          variant={isFiltering ? 'no-results' : 'no-tasks'}
          onAction={openCreateTask}
        />
      ) : (
        <>
          {viewMode === 'kanban' && (
            <KanbanView
              tasks={tasks}
              onSelectTask={setSelectedTask}
              onAddClick={openCreateTask}
            />
          )}

          {viewMode === 'list' && (
            <ListView
              tasks={tasks}
              onToggle={handleToggleComplete}
              onSelectTask={setSelectedTask}
            />
          )}

          {viewMode === 'grid' && (
            <GridView tasks={tasks} onSelectTask={setSelectedTask} />
          )}

          {viewMode === 'calendar' && (
            <CalendarView tasks={tasks} onSelectTask={setSelectedTask} />
          )}

          {viewMode === 'timeline' && (
            <TimelineView tasks={tasks} onSelectTask={setSelectedTask} />
          )}
        </>
      )}

      {/* Pagination */}
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
};

export default DashboardPage;
