import { CheckCircle2, Clock, Plus, Pencil, Trash2, AlertCircle } from 'lucide-react';

const PRIORITY_STYLES = {
  high: 'border-red-500/30 bg-red-500/10 text-red-400',
  medium: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
  low: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
};

/**
 * Kanban Board View component rendering Pending vs. Completed column views
 * with glassmorphic cards, action buttons, and responsive grid layout.
 */
const KanbanBoard = ({ tasks, onToggle, onEdit, onDelete, onAddClick }) => {
  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 animate-fade-in">
      {/* Column 1: Pending Tasks */}
      <KanbanColumn
        title="Pending Tasks"
        icon={Clock}
        iconColor="text-amber-400 bg-amber-500/10 border-amber-500/20"
        tasks={pendingTasks}
        onToggle={onToggle}
        onEdit={onEdit}
        onDelete={onDelete}
        onAddClick={onAddClick}
        emptyMessage="No pending tasks. Great job!"
      />

      {/* Column 2: Completed Tasks */}
      <KanbanColumn
        title="Completed"
        icon={CheckCircle2}
        iconColor="text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
        tasks={completedTasks}
        onToggle={onToggle}
        onEdit={onEdit}
        onDelete={onDelete}
        emptyMessage="Completed tasks will appear here."
      />
    </div>
  );
};

const KanbanColumn = ({
  title,
  icon: Icon,
  iconColor,
  tasks,
  onToggle,
  onEdit,
  onDelete,
  onAddClick,
  emptyMessage,
}) => {
  return (
    <div className="flex flex-col rounded-3xl border border-border/80 bg-panel/50 p-4 backdrop-blur-xl sm:p-5">
      {/* Column Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className={`flex h-8 w-8 items-center justify-center rounded-xl border ${iconColor}`}>
            <Icon className="h-4 w-4" />
          </div>
          <h3 className="font-display text-sm font-bold tracking-tight text-surface-50">{title}</h3>
          <span className="rounded-full border border-border bg-panel2 px-2 py-0.5 text-[11px] font-bold text-surface-50/60">
            {tasks.length}
          </span>
        </div>

        {onAddClick && (
          <button
            onClick={onAddClick}
            aria-label="Add task"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-panel2/80 text-surface-50/70 hover:border-accent-via/40 hover:text-surface-50 transition-colors"
          >
            <Plus className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Column Body */}
      <div className="mt-4 flex-1 space-y-3 min-h-[220px]">
        {tasks.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 p-8 text-center text-xs text-surface-50/40">
            {emptyMessage}
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className="group relative rounded-2xl border border-border/80 bg-panel2/70 p-4 shadow-card backdrop-blur-md transition-all duration-200 hover:border-surface-50/20 hover:bg-panel3/80 hover:shadow-card-hover"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-semibold tracking-tight ${
                      task.completed ? 'text-surface-50/40 line-through' : 'text-surface-50'
                    }`}
                  >
                    {task.title}
                  </p>
                  {task.priority && (
                    <span
                      className={`mt-2 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.medium
                      }`}
                    >
                      <AlertCircle className="h-2.5 w-2.5" />
                      {task.priority}
                    </span>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    onClick={() => onToggle(task)}
                    aria-label={task.completed ? 'Mark pending' : 'Mark complete'}
                    className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-all ${
                      task.completed
                        ? 'border-transparent bg-accent-gradient text-white shadow-glow'
                        : 'border-surface-50/25 hover:border-accent-via/70 text-surface-50/50'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onEdit(task)}
                    aria-label="Edit task"
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-surface-50/50 hover:bg-panel/80 hover:text-surface-50 transition-colors"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => onDelete(task)}
                    aria-label="Delete task"
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-surface-50/50 hover:bg-red-500/10 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default KanbanBoard;
