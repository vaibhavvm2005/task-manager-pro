import { motion } from 'framer-motion';
import { GitCommit, Layers } from 'lucide-react';

const WEEKS = ['W1 - Aug 1', 'W2 - Aug 8', 'W3 - Aug 15', 'W4 - Aug 22'];

const TimelineView = ({ tasks, onSelectTask }) => {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-card backdrop-blur-xl animate-fade-in">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-4 mb-4">
        <GitCommit className="h-5 w-5 text-purple-400" />
        <h3 className="font-display text-base font-bold text-white">Project Gantt Timeline</h3>
      </div>

      <div className="grid grid-cols-12 gap-4 text-xs font-bold text-slate-500 border-b border-slate-800 pb-2 mb-3">
        <div className="col-span-4">Task Name</div>
        {WEEKS.map((w, idx) => (
          <div key={w} className="col-span-2 text-center">
            {w}
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {tasks.map((task, i) => {
          const startCol = (i % 3) * 2 + 5; // offset spans
          const colSpan = (i % 2) + 3;

          return (
            <div
              key={task._id}
              onClick={() => onSelectTask(task)}
              className="grid grid-cols-12 items-center gap-4 cursor-pointer rounded-2xl border border-slate-800 bg-slate-950/40 p-3 hover:border-slate-700 transition-colors"
            >
              <div className="col-span-4 min-w-0">
                <p className="truncate text-xs font-bold text-slate-200">{task.title}</p>
                <p className="text-[10px] text-slate-500">{task.category || 'Engineering'}</p>
              </div>

              <div className="col-span-8 relative flex items-center h-7">
                <div
                  className="h-6 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[10px] font-bold flex items-center px-3 shadow-glow"
                  style={{
                    marginLeft: `${(i % 3) * 20}%`,
                    width: `${((i % 2) + 2) * 25}%`,
                  }}
                >
                  {task.priority || 'medium'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimelineView;
