import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * World-class Pagination: glassmorphic button styling, subtle page counts,
 * active indicator glow, responsive navigation.
 */
const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = getPageWindow(page, totalPages);

  return (
    <nav
      aria-label="Task list pagination"
      className="flex items-center justify-between pt-6 border-t border-border/50 text-xs text-surface-50/50"
    >
      <div className="hidden sm:block">
        Page <span className="font-semibold text-surface-50">{page}</span> of{' '}
        <span className="font-semibold text-surface-50">{totalPages}</span>
      </div>

      <div className="flex items-center gap-1.5 mx-auto sm:mx-0">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          aria-label="Previous page"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-panel2/80 text-surface-50/70 backdrop-blur-sm transition-all hover:border-surface-50/20 hover:text-surface-50 disabled:opacity-30 disabled:hover:border-border disabled:hover:text-surface-50/70"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {pages.map((p, i) =>
          p === '...' ? (
            <span key={`ellipsis-${i}`} className="px-1 text-xs font-semibold text-surface-50/30">
              &hellip;
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              aria-current={p === page ? 'page' : undefined}
              className={`flex h-9 min-w-9 items-center justify-center rounded-xl px-2.5 text-xs font-semibold transition-all duration-200 ${
                p === page
                  ? 'bg-accent-gradient text-white shadow-glow'
                  : 'text-surface-50/60 hover:bg-panel2 hover:text-surface-50'
              }`}
            >
              {p}
            </button>
          )
        )}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          aria-label="Next page"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-panel2/80 text-surface-50/70 backdrop-blur-sm transition-all hover:border-surface-50/20 hover:text-surface-50 disabled:opacity-30 disabled:hover:border-border disabled:hover:text-surface-50/70"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
};

const getPageWindow = (current, total) => {
  const delta = 1;
  const range = [];
  const rangeWithDots = [];
  let last;

  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
      range.push(i);
    }
  }

  for (const i of range) {
    if (last !== undefined) {
      if (i - last === 2) {
        rangeWithDots.push(last + 1);
      } else if (i - last > 2) {
        rangeWithDots.push('...');
      }
    }
    rangeWithDots.push(i);
    last = i;
  }

  return rangeWithDots;
};

export default Pagination;
