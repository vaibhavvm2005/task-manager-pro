import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Calendar, Tag, CheckSquare } from 'lucide-react';

const PRIORITY_BADGES = {
  urgent: 'border-red-500/30 bg-red-500/10 text-red-400',
  high: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
  medium: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-400',
  low: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
};

const GridView = ({ tasks, onSelectTask }) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
      {tasks.map((task, i) => {
        const subtasks = task.subtasks || [];
        const completedSub = subtasks.filter((s) => s.completed).length;
        const subPct = subtasks.length > 0 ? Math.round((completedSub / subtasks.length) * 100) : 0;

        return (
          <motion.div
            key={task._id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            onClick={() => onSelectTask(task)}
            className="group cursor-pointer rounded-3xl border border-slate-800 bg-slate-900/70 p-5 shadow-card backdrop-blur-md hover:border-slate-700 hover:shadow-card-hover transition-all"
          >
            <div className="flex items-start justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  PRIORITY_BADGES[task.priority] || PRIORITY_BADGES.medium
                }`}
              >
                {task.priority || 'medium'}
              </span>

              <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-400">
                {task.category || 'General'}
              </span>
            </div>

            <h4
              className={`mt-3 font-display text-sm font-bold tracking-tight ${
                task.completed ? 'text-slate-500 line-through' : 'text-white'
              }`}
            >
              {task.title}
            </h4>

            {subtasks.length > 0 && (
              <div className="mt-4 space-y-1.5">
                <div className="flex justify-between text-[10px] font-semibold text-slate-400">
                  <span className="flex items-center gap-1">
                    <CheckSquare className="h-3 w-3 text-indigo-400" /> {completedSub}/{subtasks.length} Subtasks
                  </span>
                  <span>{subPct}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                    style={{ width: `${subPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {new Date(task.updatedAt || Date.now()).toLocaleDateString()}
              </span>
              <span className="font-semibold text-indigo-400 group-hover:underline">
                View details &rarr;
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default GridView;
