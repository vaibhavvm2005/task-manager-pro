import { motion } from 'framer-motion';
import { Plus, CheckCircle2, Clock, PlayCircle, AlertCircle, Calendar } from 'lucide-react';

const COLUMNS = [
  { key: 'backlog', title: 'Backlog', icon: Clock, color: 'text-slate-400 bg-slate-800/80 border-slate-700' },
  { key: 'todo', title: 'To Do', icon: AlertCircle, color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' },
  { key: 'in_progress', title: 'In Progress', icon: PlayCircle, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
  { key: 'completed', title: 'Completed', icon: CheckCircle2, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
];

const PRIORITY_BADGES = {
  urgent: 'border-red-500/30 bg-red-500/10 text-red-400',
  high: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
  medium: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-400',
  low: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
};

const KanbanView = ({ tasks, onSelectTask, onAddClick }) => {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 animate-fade-in">
      {COLUMNS.map((col) => {
        const columnTasks = tasks.filter(
          (t) => (t.status || (t.completed ? 'completed' : 'todo')) === col.key
        );
        const Icon = col.icon;

        return (
          <div
            key={col.key}
            className="flex flex-col rounded-3xl border border-slate-800 bg-slate-900/50 p-4 backdrop-blur-xl"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className={`flex h-7 w-7 items-center justify-center rounded-xl border ${col.color}`}>
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <h3 className="font-display text-xs font-bold tracking-tight text-white">{col.title}</h3>
                <span className="rounded-full border border-slate-800 bg-slate-800 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-400">
                  {columnTasks.length}
                </span>
              </div>

              {col.key === 'todo' && onAddClick && (
                <button
                  onClick={onAddClick}
                  className="flex h-6 w-6 items-center justify-center rounded-lg border border-slate-800 bg-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Column Cards */}
            <div className="mt-3 flex-1 space-y-3 min-h-[300px]">
              {columnTasks.length === 0 ? (
                <div className="flex h-32 items-center justify-center rounded-2xl border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500 font-medium">
                  No tasks in {col.title}
                </div>
              ) : (
                columnTasks.map((task) => (
                  <motion.div
                    key={task._id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -2 }}
                    onClick={() => onSelectTask(task)}
                    className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-card hover:border-slate-700 hover:shadow-card-hover transition-all"
                  >
                    <div className="space-y-2">
                      <p
                        className={`text-xs font-bold tracking-tight ${
                          task.completed ? 'text-slate-500 line-through' : 'text-slate-100'
                        }`}
                      >
                        {task.title}
                      </p>

                      <div className="flex items-center justify-between text-[10px]">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-bold uppercase tracking-wider ${
                            PRIORITY_BADGES[task.priority] || PRIORITY_BADGES.medium
                          }`}
                        >
                          {task.priority || 'medium'}
                        </span>

                        <span className="flex items-center gap-1 text-slate-400">
                          <Calendar className="h-3 w-3" />
                          Today
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KanbanView;
