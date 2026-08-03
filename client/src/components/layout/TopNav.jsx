import { useState } from 'react';
import { Search, Bell, Sun, Moon, Sparkles, Command, User as UserIcon, LogOut, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../hooks/useTheme';

const TopNav = ({ onOpenCommand, onOpenNotifications }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-800/80 bg-slate-900/80 px-4 backdrop-blur-xl sm:px-6">
      {/* Left: Search Trigger / Command Palette */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          onClick={onOpenCommand}
          className="flex w-full items-center gap-2.5 rounded-2xl border border-slate-800 bg-slate-950/60 px-3.5 py-2 text-xs text-slate-400 hover:border-slate-700 hover:text-slate-200 transition-all shadow-sm"
        >
          <Search className="h-4 w-4 text-indigo-400 shrink-0" />
          <span className="truncate">Search tasks, commands, or press...</span>
          <div className="ml-auto flex items-center gap-1 rounded-md border border-slate-800 bg-slate-800/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-400">
            <Command className="h-3 w-3" /> K
          </div>
        </button>
      </div>

      {/* Right Action Icons */}
      <div className="flex items-center gap-3">
        {/* Real-time status sync badge */}
        <div className="hidden items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-400 md:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Synced
        </div>

        {/* Notifications Icon */}
        <button
          onClick={onOpenNotifications}
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-800/60 text-slate-400 hover:border-slate-700 hover:text-white transition-colors"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-500 shadow-glow" />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-800/60 text-slate-400 hover:border-slate-700 hover:text-white transition-colors"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-indigo-400" />}
        </button>

        {/* User Profile Menu */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-800/60 p-1 hover:border-slate-700 transition-colors"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-indigo-500/20 font-bold text-xs text-indigo-300 border border-indigo-500/30">
              {user?.name ? user.name[0] : 'A'}
            </div>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-800 bg-slate-900/95 p-2 shadow-2xl backdrop-blur-2xl animate-scale-in">
              <div className="border-b border-slate-800 px-3 py-2">
                <p className="text-xs font-bold text-white">{user?.name || 'Alex Rivera'}</p>
                <p className="text-[10px] text-slate-400">{user?.email || 'alex@linear.app'}</p>
              </div>

              <div className="pt-1">
                <button
                  onClick={logout}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopNav;
