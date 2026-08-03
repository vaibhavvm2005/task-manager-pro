import { useState, useCallback } from 'react';
import { Plus, Sparkles } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import StatsBar from '../components/task/StatsBar';
import TaskFilters from '../components/task/TaskFilters';
import TaskList from '../components/task/TaskList';
import TaskForm from '../components/task/TaskForm';
import DeleteConfirmModal from '../components/task/DeleteConfirmModal';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import Pagination from '../components/ui/Pagination';
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut';

/**
 * Main Task Manager Dashboard page with telemetry stats, filter tools,
 * view mode toggles, and modal handlers.
 */
const Dashboard = () => {
  const {
    tasks,
    stats,
    isLoading,
    isMutating,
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
    addTask,
    editTask,
    toggleComplete,
    removeTask,
  } = useTasks();

  const [viewMode, setViewMode] = useState('list'); // 'list' | 'kanban'
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [showCelebration, setShowCelebration] = useState(false);

  const openCreateForm = useCallback(() => {
    setEditingTask(null);
    setIsFormOpen(true);
  }, []);

  const openEditForm = useCallback((task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  }, []);

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingTask(null);
  }, []);

  // Trigger celebration particle effect when completing a task
  const handleToggleComplete = useCallback(
    async (task) => {
      const willComplete = !task.completed;
      if (willComplete) {
        setShowCelebration(true);
        setTimeout(() => setShowCelebration(false), 1200);
      }
      await toggleComplete(task);
    },
    [toggleComplete]
  );

  // Keyboard shortcut: press "n" anywhere outside inputs to add a task
  useKeyboardShortcut('n', openCreateForm);

  const handleFormSubmit = async (payload) => {
    const success = editingTask
      ? await editTask(editingTask._id, payload)
      : await addTask(payload.title);

    if (success) closeForm();
    return success;
  };

  const handleDeleteConfirm = async () => {
    const success = await removeTask(deletingTask._id);
    if (success) setDeletingTask(null);
  };

  return (
    <main className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Task Completion Celebration Effect Overlay */}
      {showCelebration && <CelebrationOverlay />}

      {/* Header section */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Workspace <span className="text-gradient">Tasks</span>
            </h1>
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <p className="mt-1.5 text-sm font-medium text-surface-50/50">
            Organize, prioritize, and achieve your goals. Press{' '}
            <kbd className="rounded-md border border-border bg-panel3 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-surface-50/80 shadow-sm">
              N
            </kbd>{' '}
            to add a task.
          </p>
        </div>
        <Button icon={Plus} onClick={openCreateForm} className="w-full sm:w-auto">
          New task
        </Button>
      </div>

      {/* Telemetry Stats Instrument */}
      <div className="mb-8">
        <StatsBar stats={stats} />
      </div>

      {/* Filters, View Switcher & Search Bar */}
      <div className="mb-6">
        <TaskFilters
          status={status}
          setStatus={setStatus}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          sortKey={sortKey}
          setSortKey={setSortKey}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />
      </div>

      {/* Task List / Kanban Grid */}
      <TaskList
        tasks={tasks}
        isLoading={isLoading}
        isFiltering={isFiltering}
        viewMode={viewMode}
        onToggle={handleToggleComplete}
        onEdit={openEditForm}
        onDelete={setDeletingTask}
        onAddClick={openCreateForm}
      />

      {/* Pagination */}
      <div className="mt-8">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>

      {/* Create / Edit Form Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={closeForm}
        title={editingTask ? 'Edit Task Details' : 'Create New Task'}
      >
        <TaskForm
          task={editingTask}
          onSubmit={handleFormSubmit}
          onCancel={closeForm}
          isSubmitting={isMutating}
        />
      </Modal>

      {/* Delete Confirmation Gate Modal */}
      <DeleteConfirmModal
        isOpen={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleDeleteConfirm}
        taskTitle={deletingTask?.title}
        isDeleting={isMutating}
      />
    </main>
  );
};

/**
 * Animated Celebration Burst overlay when completing tasks
 */
const CelebrationOverlay = () => (
  <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
    <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2.5 backdrop-blur-xl animate-scale-in shadow-glow">
      <Sparkles className="h-5 w-5 text-emerald-400 animate-spin" />
      <span className="font-display text-sm font-bold text-emerald-300">Task Completed! 🎉</span>
    </div>
  </div>
);

export default Dashboard;
