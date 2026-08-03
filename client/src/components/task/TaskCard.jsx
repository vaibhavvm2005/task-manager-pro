import { Check, Pencil, Trash2, Calendar, Tag, AlertCircle } from 'lucide-react';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const PRIORITY_STYLES = {
  high: 'border-red-500/30 bg-red-500/10 text-red-400',
  medium: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
  low: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
};

/**
 * World-class task card item with:
 * - Glassmorphic card surface & hover lift physics
 * - Animated gradient accent stripe
 * - Priority badge indicator
 * - Category tags & formatted date
 * - Micro-interactive checkbox animation
 */
const TaskCard = ({ task, onToggle, onEdit, onDelete, style }) => {
  const priority = task.priority || 'medium';
  const category = task.category || (task.completed ? 'Archived' : 'Active');

  return (
    <div
      style={style}
      className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-border/80 bg-panel/70 p-4 shadow-card backdrop-blur-md transition-all duration-200 hover:border-surface-50/20 hover:bg-panel2/80 hover:shadow-card-hover focus-within:border-surface-50/20 animate-fade-in"
    >
      {/* Left glowing gradient bar */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-0 h-full w-1 bg-accent-gradient transition-opacity duration-200 ${
          task.completed ? 'opacity-0' : 'opacity-70 group-hover:opacity-100'
        }`}
      />

      {/* Checkbox button with pop animation */}
      <button
        onClick={() => onToggle(task)}
        aria-label={task.completed ? 'Mark as pending' : 'Mark as completed'}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 active:scale-90 ${
          task.completed
            ? 'border-transparent bg-accent-gradient shadow-glow scale-100'
            : 'border-surface-50/25 bg-panel2/80 hover:border-accent-via/70 hover:scale-105'
        }`}
      >
        <Check
          className={`h-4 w-4 text-white transition-transform duration-200 ${
            task.completed ? 'scale-100 animate-check-pop' : 'scale-0'
          }`}
          strokeWidth={3}
        />
      </button>

      {/* Main content */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p
            className={`text-sm font-semibold tracking-tight transition-colors duration-200 ${
              task.completed ? 'text-surface-50/40 line-through' : 'text-surface-50'
            }`}
          >
            {task.title}
          </p>

          {/* Priority Badge */}
          {priority && (
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                PRIORITY_STYLES[priority] || PRIORITY_STYLES.medium
              }`}
            >
              <AlertCircle className="h-2.5 w-2.5" />
              {priority}
            </span>
          )}
        </div>

        {/* Subtext: Date & Category */}
        <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-surface-50/40">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {task.completed ? 'Completed' : 'Created'} &middot; {formatDate(task.updatedAt)}
          </span>

          {category && (
            <span className="hidden items-center gap-1 sm:flex">
              <Tag className="h-3 w-3 text-surface-50/30" />
              <span className="rounded-md bg-panel3 px-1.5 py-0.5 text-[10px] font-medium text-surface-50/60">
                {category}
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Action buttons (Edit & Delete) */}
      <div className="flex shrink-0 items-center gap-1 opacity-90 transition-opacity duration-200 group-hover:opacity-100 max-sm:opacity-100">
        <button
          onClick={() => onEdit(task)}
          aria-label="Edit task"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-surface-50/50 transition-colors hover:bg-panel3 hover:text-surface-50"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => onDelete(task)}
          aria-label="Delete task"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-surface-50/50 transition-colors hover:bg-red-500/10 hover:text-red-400"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
