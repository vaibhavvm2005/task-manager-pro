import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  LayoutDashboard,
  BarChart3,
  Users,
  Settings,
  Plus,
  Moon,
  Sun,
  LogOut,
  Command,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../hooks/useTheme';

const CommandPalette = ({ isOpen, onClose, onQuickTask }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(true); // open trigger
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'create',
      label: 'Create New Task',
      shortcut: 'N',
      icon: Plus,
      color: 'text-primary-500 bg-primary-500/10',
      run: () => {
        onClose();
        if (onQuickTask) onQuickTask();
      },
    },
    {
      id: 'dashboard',
      label: 'Go to Dashboard',
      shortcut: 'G D',
      icon: LayoutDashboard,
      color: 'text-indigo-400 bg-indigo-500/10',
      run: () => {
        navigate('/dashboard');
        onClose();
      },
    },
    {
      id: 'analytics',
      label: 'Go to Analytics & Velocity',
      shortcut: 'G A',
      icon: BarChart3,
      color: 'text-purple-400 bg-purple-500/10',
      run: () => {
        navigate('/analytics');
        onClose();
      },
    },
    {
      id: 'team',
      label: 'Go to Team Workspace',
      shortcut: 'G T',
      icon: Users,
      color: 'text-cyan-400 bg-cyan-500/10',
      run: () => {
        navigate('/team');
        onClose();
      },
    },
    {
      id: 'settings',
      label: 'Go to Settings',
      shortcut: 'G S',
      icon: Settings,
      color: 'text-slate-400 bg-slate-500/10',
      run: () => {
        navigate('/settings');
        onClose();
      },
    },
    {
      id: 'theme',
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      shortcut: 'T',
      icon: theme === 'dark' ? Sun : Moon,
      color: 'text-amber-400 bg-amber-500/10',
      run: () => {
        toggleTheme();
        onClose();
      },
    },
    {
      id: 'logout',
      label: 'Log Out',
      shortcut: '⌥ L',
      icon: LogOut,
      color: 'text-red-400 bg-red-500/10',
      run: () => {
        logout();
        navigate('/');
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Raycast Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-900/90 shadow-2xl backdrop-blur-2xl"
        >
          {/* Top Search Field */}
          <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-4">
            <Search className="h-5 w-5 text-indigo-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search workspace..."
              className="w-full bg-transparent text-sm font-medium text-slate-100 placeholder:text-slate-500 focus:outline-none"
            />
            <div className="flex items-center gap-1 rounded-md border border-slate-800 bg-slate-800/80 px-2 py-0.5 font-mono text-[10px] text-slate-400">
              <Command className="h-3 w-3" /> K
            </div>
          </div>

          {/* Action List */}
          <div className="max-h-80 overflow-y-auto p-2 scrollbar-thin">
            {filtered.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                No matching commands found.
              </div>
            ) : (
              filtered.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.id}
                    onClick={action.run}
                    className="group flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-xs font-medium text-slate-200 hover:bg-slate-800/80 hover:text-white transition-all duration-150"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-xl ${action.color}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-semibold">{action.label}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-slate-500 group-hover:text-slate-300">
                        {action.shortcut}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400" />
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Footer hints */}
          <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950/40 px-5 py-2.5 text-[11px] text-slate-500">
            <span>Pro tip: Press <kbd className="text-slate-400">ESC</kbd> to exit</span>
            <span className="flex items-center gap-1 text-indigo-400 font-semibold">
              Linear Command Engine ⚡
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CommandPalette;
