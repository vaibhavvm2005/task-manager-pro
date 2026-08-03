import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Layers,
  Plus,
  Command,
  CheckCircle2,
  FolderKanban,
  Calendar,
  Clock,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/analytics', label: 'Analytics & Velocity', icon: BarChart3 },
  { path: '/team', label: 'Team Members', icon: Users },
  { path: '/settings', label: 'Settings', icon: Settings },
];

const Sidebar = ({ onQuickTask, onOpenCommand }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { activeWorkspace, workspaces, switchWorkspace } = useWorkspace();
  const { user } = useAuth();

  return (
    <aside
      className={`relative flex flex-col border-r border-slate-800 bg-slate-900/90 backdrop-blur-2xl transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Workspace Switcher Header */}
      <div className="flex h-16 items-center justify-between border-b border-slate-800 px-4">
        {!collapsed && (
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-sm shadow-glow">
              {activeWorkspace?.icon || '⚡'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold tracking-tight text-white">
                {activeWorkspace?.name || 'Linear Workspace'}
              </p>
              <p className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider">
                Pro Plan
              </p>
            </div>
          </div>
        )}

        {collapsed && (
          <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold shadow-glow">
            {activeWorkspace?.icon || '⚡'}
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          aria-label="Collapse sidebar"
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-800 bg-slate-800/80 text-slate-400 hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Quick Task CTA */}
      <div className="p-3">
        <button
          onClick={onQuickTask}
          className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 font-bold text-white shadow-glow hover:brightness-110 active:scale-[0.98] transition-all ${
            collapsed ? 'h-10 w-10 p-0 mx-auto' : 'h-11 px-4 text-xs'
          }`}
        >
          <Plus className="h-4 w-4 shrink-0" />
          {!collapsed && <span>New Task</span>}
        </button>
      </div>

      {/* Command Palette Launcher Bar */}
      {!collapsed && (
        <div className="px-3 pb-2">
          <button
            onClick={onOpenCommand}
            className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs font-medium text-slate-400 hover:border-slate-700 hover:text-slate-200 transition-all"
          >
            <span className="flex items-center gap-2">
              <Command className="h-3.5 w-3.5 text-indigo-400" />
              Quick Actions
            </span>
            <kbd className="rounded-md border border-slate-800 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px]">
              ⌘K
            </kbd>
          </button>
        </div>
      )}

      {/* Main Navigation Links */}
      <nav className="flex-1 space-y-1 p-3">
        <p className={`px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 ${collapsed ? 'hidden' : 'block'}`}>
          Navigation
        </p>

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/10 text-indigo-300 border border-indigo-500/30 shadow-sm'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                } ${collapsed ? 'justify-center px-0' : ''}`
              }
            >
              <Icon className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110" />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* User Profile Mini Footer */}
      <div className="border-t border-slate-800 p-3">
        <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-500/20 font-bold text-purple-300 border border-purple-500/30">
            {user?.avatar ? (
              <img src={user.avatar} alt="avatar" className="h-full w-full rounded-xl object-cover" />
            ) : (
              <span>{user?.name ? user.name[0] : 'A'}</span>
            )}
          </div>

          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-white">{user?.name || 'Alex Rivera'}</p>
              <p className="truncate text-[10px] text-slate-400">{user?.email || 'alex@linear.app'}</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
