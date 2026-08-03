import { CheckCircle2, Clock, Flame, Layers } from 'lucide-react';

/**
 * Signature instrument strip of the dashboard: animated SVG progress ring
 * with glowing gradient stroke, tabular telemetry readouts, streak status,
 * and frosted glass surface.
 */
const StatsBar = ({ stats }) => {
  const { total, completed, pending } = stats;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-panel/70 p-4 shadow-card backdrop-blur-xl sm:p-5">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute -top-20 -left-20 h-40 w-40 rounded-full bg-accent-via/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Main Progress Ring instrument */}
        <div className="flex items-center gap-4 rounded-2xl border border-border/60 bg-panel2/60 p-3.5 backdrop-blur-md">
          <div className="relative flex h-[72px] w-[72px] shrink-0 items-center justify-center">
            <svg viewBox="0 0 76 76" className="h-[72px] w-[72px] -rotate-90">
              <circle
                cx="38"
                cy="38"
                r={radius}
                strokeWidth="6"
                fill="none"
                className="stroke-panel3"
              />
              <circle
                cx="38"
                cy="38"
                r={radius}
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                stroke="url(#stats-ring-gradient)"
                className="transition-[stroke-dashoffset] duration-700 ease-out"
              />
              <defs>
                <linearGradient id="stats-ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="50%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-base font-extrabold tabular-nums tracking-tight">
                {pct}%
              </span>
            </div>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-surface-50/40">
              Completion Rate
            </p>
            <p className="mt-0.5 font-display text-2xl font-bold tabular-nums">
              {completed}
              <span className="text-sm font-normal text-surface-50/35"> / {total}</span>
            </p>
          </div>
        </div>

        {/* Readout: Total Tasks */}
        <Readout
          icon={Layers}
          label="Total Tasks"
          value={total}
          badgeText="All Items"
          iconBg="bg-accent-via/10 text-accent-via border border-accent-via/20"
        />

        {/* Readout: Completed */}
        <Readout
          icon={CheckCircle2}
          label="Completed"
          value={completed}
          badgeText="Done"
          iconBg="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
        />

        {/* Readout: Pending & Velocity Streak */}
        <Readout
          icon={Clock}
          label="Pending"
          value={pending}
          badgeIcon={Flame}
          badgeText={pct >= 80 ? 'On Fire 🔥' : 'In Progress'}
          iconBg="bg-amber-500/10 text-amber-400 border border-amber-500/20"
        />
      </div>
    </div>
  );
};

const Readout = ({ icon: Icon, label, value, badgeText, badgeIcon: BadgeIcon, iconBg }) => (
  <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-panel2/60 p-3.5 backdrop-blur-md">
    <div className="flex items-center gap-3">
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBg}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-surface-50/40">
          {label}
        </p>
        <p className="font-display text-2xl font-bold tabular-nums text-surface-50">{value}</p>
      </div>
    </div>
    {badgeText && (
      <span className="flex items-center gap-1 rounded-full border border-border bg-panel3/80 px-2.5 py-1 text-[10px] font-semibold text-surface-50/60">
        {BadgeIcon && <BadgeIcon className="h-3 w-3 text-amber-400" />}
        {badgeText}
      </span>
    )}
  </div>
);

export default StatsBar;
