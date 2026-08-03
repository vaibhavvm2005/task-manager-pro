import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, CheckCircle2, UserPlus, MessageSquare, Sparkles } from 'lucide-react';

const MOCK_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Task Assigned',
    desc: 'Sarah assigned "Build auth endpoints" to you',
    time: '5m ago',
    icon: CheckCircle2,
    color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
  {
    id: 'n2',
    title: 'New Comment',
    desc: 'David left a comment on "Design Hero Section"',
    time: '1h ago',
    icon: MessageSquare,
    color: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  },
  {
    id: 'n3',
    title: 'Team Invite Accepted',
    desc: 'Elena joined workspace "Linear Engine"',
    time: '3h ago',
    icon: UserPlus,
    color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
];

const NotificationDrawer = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          onClick={onClose}
        />

        <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-sm border-l border-slate-800 bg-slate-900/95 text-slate-100 shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-indigo-400" />
                  <h2 className="text-sm font-bold tracking-tight">Notifications</h2>
                </div>
                <button
                  onClick={onClose}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
                {MOCK_NOTIFICATIONS.map((n) => {
                  const Icon = n.icon;
                  return (
                    <div
                      key={n.id}
                      className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-950/40 p-3.5 hover:border-slate-700 transition-colors"
                    >
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${n.color}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between text-xs font-bold text-white">
                          <span>{n.title}</span>
                          <span className="text-[10px] text-slate-500 font-medium">{n.time}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-400">{n.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default NotificationDrawer;
