import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CalendarView = ({ tasks, onSelectTask }) => {
  // Generate 28 mock calendar date cells for the current month
  const cells = Array.from({ length: 28 }).map((_, idx) => {
    const dayNum = idx + 1;
    const dayTasks = tasks.filter((t, i) => i % 28 === idx % 7);
    return { dayNum, dayTasks };
  });

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-card backdrop-blur-xl animate-fade-in">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5 text-indigo-400" />
          <h3 className="font-display text-base font-bold text-white">August 2026</h3>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-800 bg-slate-800/80 text-slate-400 hover:text-white">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-800 bg-slate-800/80 text-slate-400 hover:text-white">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-500 mb-2">
        {DAYS.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {cells.map((cell, i) => (
          <div
            key={i}
            className="min-h-[100px] rounded-2xl border border-slate-800/80 bg-slate-950/40 p-2 hover:border-slate-700 transition-colors"
          >
            <span className="text-[11px] font-bold text-slate-400">{cell.dayNum}</span>
            <div className="mt-1 space-y-1">
              {cell.dayTasks.map((t) => (
                <div
                  key={t._id}
                  onClick={() => onSelectTask(t)}
                  className="cursor-pointer truncate rounded-lg bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-300 hover:bg-indigo-500/20"
                >
                  {t.title}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarView;
