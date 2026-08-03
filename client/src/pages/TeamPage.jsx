import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, UserPlus, Mail, Shield, CheckCircle2, Sparkles, Activity } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../components/ui/Modal';

const MEMBERS = [
  {
    id: 'm1',
    name: 'Alex Rivera',
    email: 'alex@linear.app',
    role: 'Owner',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    status: 'Active Now',
  },
  {
    id: 'm2',
    name: 'Sarah Connor',
    email: 'sarah@linear.app',
    role: 'Admin',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    status: 'Active 12m ago',
  },
  {
    id: 'm3',
    name: 'David Kim',
    email: 'david@linear.app',
    role: 'Member',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    status: 'Active 1h ago',
  },
];

const ACTIVITIES = [
  { id: 'a1', user: 'Sarah Connor', action: 'completed task', target: 'Design System Tokens v2.0', time: '10 minutes ago' },
  { id: 'a2', user: 'Alex Rivera', action: 'created subtask', target: 'API Rate Limiting Middleware', time: '45 minutes ago' },
  { id: 'a3', user: 'David Kim', action: 'commented on', target: 'Kanban Drag & Drop View', time: '2 hours ago' },
];

const TeamPage = () => {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [email, setEmail] = useState('');

  const handleInviteSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success(`Invitation sent to ${email}`);
    setEmail('');
    setInviteOpen(false);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-cyan-400" />
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Team Workspace <span className="text-gradient">Members</span>
            </h1>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Manage workspace roles, invite engineers & designers, and track real-time activity.
          </p>
        </div>

        <button
          onClick={() => setInviteOpen(true)}
          className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-glow hover:brightness-110 active:scale-95 transition-all"
        >
          <UserPlus className="h-4 w-4" /> Invite Teammate
        </button>
      </div>

      {/* Member Grid & Activity Log */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-display text-base font-bold text-white mb-2">Active Members ({MEMBERS.length})</h3>

          {MEMBERS.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between rounded-3xl border border-slate-800 bg-slate-900/60 p-4 shadow-card backdrop-blur-xl hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center gap-3">
                <img src={member.avatar} alt={member.name} className="h-10 w-10 rounded-2xl object-cover border border-indigo-500/30" />
                <div>
                  <p className="text-xs font-bold text-white">{member.name}</p>
                  <p className="text-[11px] text-slate-400">{member.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  {member.status}
                </span>

                <span className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-300">
                  {member.role}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Activity Feed */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-card backdrop-blur-xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Activity className="h-4 w-4 text-indigo-400" />
            <h3 className="font-display text-sm font-bold text-white">Live Activity Stream</h3>
          </div>

          <div className="space-y-4">
            {ACTIVITIES.map((act) => (
              <div key={act.id} className="text-xs space-y-0.5">
                <p className="text-slate-300">
                  <span className="font-bold text-white">{act.user}</span> {act.action}{' '}
                  <span className="font-semibold text-indigo-400">{act.target}</span>
                </p>
                <p className="text-[10px] text-slate-500">{act.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Invite Modal */}
      <Modal isOpen={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite Team Member">
        <form onSubmit={handleInviteSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Teammate Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="colleague@linear.app"
                className="h-11 w-full rounded-2xl border border-slate-800 bg-slate-950/80 pl-10 pr-4 text-xs font-medium text-white placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setInviteOpen(false)}
              className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-2 text-xs font-bold text-white shadow-glow hover:brightness-110"
            >
              Send Invite
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TeamPage;
