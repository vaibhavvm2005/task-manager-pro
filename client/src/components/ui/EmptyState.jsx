import { Plus } from 'lucide-react';
import Button from './Button';

/**
 * World-class empty state component with illuminated SVG artwork,
 * dual variant messaging (no tasks vs. search empty), and CTA.
 */
const EmptyState = ({ variant = 'no-tasks', onAction }) => {
  const isFiltered = variant === 'no-results';

  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-dashed border-border/80 bg-panel/30 px-6 py-16 text-center backdrop-blur-md animate-fade-in">
      <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-accent-via/10 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-accent-to/10 blur-3xl" />

      {isFiltered ? <SearchIllustration /> : <ChecklistIllustration />}

      <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-surface-50">
        {isFiltered ? 'No tasks found' : 'Ready to clear your mind?'}
      </h3>
      <p className="mt-2 max-w-sm text-sm text-surface-50/50 leading-relaxed">
        {isFiltered
          ? 'No tasks matched your current search filters. Try adjusting your query or resetting status tabs.'
          : 'Your task list is completely empty. Create your first task to start tracking work.'}
      </p>
      {!isFiltered && onAction && (
        <div className="mt-6">
          <Button icon={Plus} onClick={onAction}>
            Create your first task
          </Button>
        </div>
      )}
    </div>
  );
};

const ChecklistIllustration = () => (
  <svg width="100" height="80" viewBox="0 0 100 80" fill="none" aria-hidden="true" className="drop-shadow-glow">
    <rect x="12" y="10" width="68" height="62" rx="14" className="fill-panel2/90 stroke-border" strokeWidth="1.5" />
    <rect x="24" y="26" width="6" height="6" rx="2" className="fill-accent-via/80" />
    <rect x="36" y="27" width="30" height="4" rx="2" className="fill-surface-50/20" />
    <rect x="24" y="40" width="6" height="6" rx="2" className="fill-accent-to/80" />
    <rect x="36" y="41" width="22" height="4" rx="2" className="fill-surface-50/20" />
    <rect x="24" y="54" width="6" height="6" rx="2" className="fill-cyan-400/80" />
    <rect x="36" y="55" width="26" height="4" rx="2" className="fill-surface-50/20" />

    <circle cx="76" cy="20" r="16" fill="url(#empty-glow)" />
    <path d="M70 20.5l4 4 8-8" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

    <defs>
      <linearGradient id="empty-glow" x1="60" y1="4" x2="92" y2="36" gradientUnits="userSpaceOnUse">
        <stop stopColor="#7c3aed" />
        <stop offset="0.5" stopColor="#a855f7" />
        <stop offset="1" stopColor="#ec4899" />
      </linearGradient>
    </defs>
  </svg>
);

const SearchIllustration = () => (
  <svg width="100" height="80" viewBox="0 0 100 80" fill="none" aria-hidden="true" className="drop-shadow-glow">
    <rect x="16" y="12" width="60" height="56" rx="12" className="fill-panel2/90 stroke-border" strokeWidth="1.5" />
    <rect x="28" y="26" width="24" height="4" rx="2" className="fill-surface-50/15" />
    <rect x="28" y="38" width="16" height="4" rx="2" className="fill-surface-50/15" />
    <rect x="28" y="50" width="20" height="4" rx="2" className="fill-surface-50/15" />

    <circle cx="68" cy="52" r="16" className="fill-panel/95 stroke-border" strokeWidth="1.5" />
    <circle cx="68" cy="52" r="9" fill="none" stroke="url(#search-glow)" strokeWidth="2.5" />
    <line x1="74.5" y1="58.5" x2="82" y2="66" stroke="url(#search-glow)" strokeWidth="2.8" strokeLinecap="round" />

    <defs>
      <linearGradient id="search-glow" x1="52" y1="36" x2="84" y2="68" gradientUnits="userSpaceOnUse">
        <stop stopColor="#a855f7" />
        <stop offset="1" stopColor="#ec4899" />
      </linearGradient>
    </defs>
  </svg>
);

export default EmptyState;
