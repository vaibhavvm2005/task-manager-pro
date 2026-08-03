import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Flame, CheckCircle2, Clock, Zap, Layers } from 'lucide-react';

const HEATMAP_DAYS = Array.from({ length: 28 }).map((_, i) => ({
  day: i + 1,
  intensity: (i * 3 + 2) % 5, // 0 to 4 level
}));

const AnalyticsPage = () => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-indigo-400" />
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Analytics & <span className="text-gradient">Velocity</span>
          </h1>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Telemetry reports on team productivity, completion velocity, and workspace output.
        </p>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Weekly Velocity"
          value="42 Tasks"
          change="+18% vs last week"
          icon={TrendingUp}
          color="text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
        />
        <MetricCard
          title="Completion Rate"
          value="88.4%"
          change="+4.2% efficiency"
          icon={CheckCircle2}
          color="text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
        />
        <MetricCard
          title="Current Streak"
          value="12 Days"
          change="🔥 On Fire!"
          icon={Flame}
          color="text-amber-400 bg-amber-500/10 border-amber-500/20"
        />
        <MetricCard
          title="Avg Turnaround"
          value="1.4 Days"
          change="-0.6 days faster"
          icon={Zap}
          color="text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
        />
      </div>

      {/* Productivity Heatmap */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-card backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div>
            <h3 className="font-display text-base font-bold text-white">30-Day Activity Heatmap</h3>
            <p className="text-xs text-slate-400">Task completions per day across workspace members</p>
          </div>
          <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-300">
            High Velocity
          </span>
        </div>

        <div className="grid grid-cols-7 gap-3 text-center">
          {HEATMAP_DAYS.map((d) => {
            const colors = [
              'bg-slate-950/80 border-slate-800',
              'bg-indigo-900/40 border-indigo-800/40 text-indigo-300',
              'bg-indigo-700/60 border-indigo-600/60 text-white',
              'bg-indigo-500 border-indigo-400 text-white shadow-glow',
              'bg-purple-500 border-purple-400 text-white shadow-glow-purple',
            ];
            return (
              <div
                key={d.day}
                className={`flex h-12 flex-col items-center justify-center rounded-2xl border text-xs font-bold transition-all hover:scale-105 ${
                  colors[d.intensity]
                }`}
              >
                <span>Day {d.day}</span>
                <span className="text-[10px] opacity-75">{d.intensity * 3} tasks</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-card backdrop-blur-xl space-y-4">
          <h3 className="font-display text-base font-bold text-white">Tasks by Category</h3>

          <ProgressBar label="Engineering & Frontend" count={18} total={30} color="from-indigo-500 to-purple-500" />
          <ProgressBar label="Product Design & UI/UX" count={12} total={30} color="from-purple-500 to-pink-500" />
          <ProgressBar label="Backend APIs & Security" count={8} total={30} color="from-cyan-500 to-blue-500" />
          <ProgressBar label="DevOps & Infrastructure" count={6} total={30} color="from-emerald-500 to-teal-500" />
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-card backdrop-blur-xl space-y-4">
          <h3 className="font-display text-base font-bold text-white">Tasks by Priority</h3>

          <ProgressBar label="Urgent 🔥" count={4} total={25} color="from-red-500 to-rose-600" />
          <ProgressBar label="High Priority" count={9} total={25} color="from-amber-500 to-orange-500" />
          <ProgressBar label="Medium Priority" count={8} total={25} color="from-indigo-500 to-purple-500" />
          <ProgressBar label="Low Priority" count={4} total={25} color="from-cyan-500 to-blue-500" />
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, change, icon: Icon, color }) => (
  <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5 shadow-card backdrop-blur-xl space-y-3">
    <div className="flex items-center justify-between">
      <span className="text-xs font-semibold text-slate-400">{title}</span>
      <div className={`flex h-9 w-9 items-center justify-center rounded-2xl border ${color}`}>
        <Icon className="h-4.5 w-4.5" />
      </div>
    </div>
    <div>
      <p className="font-display text-2xl font-extrabold text-white">{value}</p>
      <p className="text-[11px] font-semibold text-emerald-400 mt-0.5">{change}</p>
    </div>
  </div>
);

const ProgressBar = ({ label, count, total, color }) => {
  const pct = Math.round((count / total) * 100);
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs font-semibold">
        <span className="text-slate-300">{label}</span>
        <span className="text-slate-400">{count} tasks ({pct}%)</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
        <div className={`h-full bg-gradient-to-r ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};

export default AnalyticsPage;
