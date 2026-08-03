import { CheckCircle2, Moon, Sun, Sparkles } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-surface-950/75 backdrop-blur-xl transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-accent-gradient shadow-glow transition-transform duration-300 hover:scale-105">
            <CheckCircle2 className="h-5 w-5 text-white" strokeWidth={2.5} />
            <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-display text-base font-bold tracking-tight sm:text-lg">
              Task Manager <span className="text-gradient">Pro</span>
            </span>
            <span className="hidden items-center gap-1.5 rounded-full border border-accent-via/20 bg-accent-via/10 px-2.5 py-0.5 text-[11px] font-semibold text-accent-via sm:flex">
              <Sparkles className="h-3 w-3" />
              v2.0
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-xl border border-border/80 bg-panel2/60 px-3 py-1.5 text-xs text-surface-50/50 md:flex">
            <span>Press</span>
            <kbd className="rounded-md border border-border bg-panel3 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-surface-50/80 shadow-sm">
              N
            </kbd>
            <span>for quick task</span>
          </div>

          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="group flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-panel2/80 text-surface-50/70 backdrop-blur-sm transition-all duration-200 hover:border-accent-via/40 hover:bg-panel3 hover:text-surface-50 hover:shadow-glow"
          >
            {theme === 'dark' ? (
              <Sun className="h-4.5 w-4.5 transition-transform duration-300 group-hover:rotate-45 text-amber-300" />
            ) : (
              <Moon className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-rotate-12 text-indigo-500" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
