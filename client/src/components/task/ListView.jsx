import { motion } from 'framer-motion';
import { Check, Calendar, Tag, AlertCircle, User } from 'lucide-react';

const PRIORITY_BADGES = {
  urgent: 'border-red-500/30 bg-red-500/10 text-red-400',
  high: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
  medium: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-400',
  low: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
};

const ListView = ({ tasks, onToggle, onSelectTask }) => {
  return (
    <div className="space-y-2.5 animate-fade-in">
      {tasks.map((task, i) => (
        <motion.div
          key={task._id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.03 }}
          className="group relative flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 backdrop-blur-md transition-all hover:border-slate-700 hover:bg-slate-800/60"
        >
          {/* Checkbox button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggle(task);
            }}
            aria-label={task.completed ? 'Mark pending' : 'Mark completed'}
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border transition-all ${
              task.completed
                ? 'border-transparent bg-gradient-to-r from-indigo-500 to-purple-500 shadow-glow scale-100'
                : 'border-slate-700 bg-slate-800 hover:border-indigo-500/70'
            }`}
          >
            <Check
              className={`h-3.5 w-3.5 text-white transition-transform ${
                task.completed ? 'scale-100' : 'scale-0'
              }`}
              strokeWidth={3}
            />
          </button>

          {/* Title & Info */}
          <div
            onClick={() => onSelectTask(task)}
            className="min-w-0 flex-1 cursor-pointer"
          >
            <div className="flex flex-wrap items-center gap-2">
              <p
                className={`text-xs font-bold tracking-tight transition-colors ${
                  task.completed ? 'text-slate-500 line-through' : 'text-slate-100'
                }`}
              >
                {task.title}
              </p>

              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  PRIORITY_BADGES[task.priority] || PRIORITY_BADGES.medium
                }`}
              >
                {task.priority || 'medium'}
              </span>
            </div>

            <div className="mt-1 flex items-center gap-3 text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3 text-slate-500" />
                Updated {new Date(task.updatedAt || Date.now()).toLocaleDateString()}
              </span>

              {task.category && (
                <span className="flex items-center gap-1">
                  <Tag className="h-3 w-3 text-slate-500" />
                  <span className="rounded-md bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
                    {task.category}
                  </span>
                </span>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ListView;
