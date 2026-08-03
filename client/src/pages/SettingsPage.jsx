import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, User, Moon, Sun, Key, Bell, Shield, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';

const SettingsPage = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  const [name, setName] = useState(user?.name || 'Alex Rivera');
  const [email, setEmail] = useState(user?.email || 'alex@linear.app');
  const [copiedKey, setCopiedKey] = useState(false);

  const apiKey = 'linear_live_sk_9481029481029381029381';

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    toast.success('API Key copied to clipboard');
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    toast.success('Profile settings updated');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto animate-fade-in">
      <div>
        <div className="flex items-center gap-2">
          <Settings className="h-6 w-6 text-indigo-400" />
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Workspace <span className="text-gradient">Settings</span>
          </h1>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Manage your account profile, theme preferences, API credentials, and notifications.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Settings Navigation Tabs */}
        <div className="w-full lg:w-64 space-y-1">
          <TabButton
            id="profile"
            label="Profile Preferences"
            icon={User}
            active={activeTab === 'profile'}
            onClick={() => setActiveTab('profile')}
          />
          <TabButton
            id="appearance"
            label="Appearance & Theme"
            icon={theme === 'dark' ? Moon : Sun}
            active={activeTab === 'appearance'}
            onClick={() => setActiveTab('appearance')}
          />
          <TabButton
            id="notifications"
            label="Notifications Config"
            icon={Bell}
            active={activeTab === 'notifications'}
            onClick={() => setActiveTab('notifications')}
          />
          <TabButton
            id="security"
            label="Security & API Keys"
            icon={Key}
            active={activeTab === 'security'}
            onClick={() => setActiveTab('security')}
          />
        </div>

        {/* Tab Panel */}
        <div className="flex-1 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-card backdrop-blur-xl">
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-5">
              <h3 className="font-display text-base font-bold text-white mb-4">Profile Information</h3>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 w-full rounded-2xl border border-slate-800 bg-slate-950/80 px-4 text-xs font-medium text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 w-full rounded-2xl border border-slate-800 bg-slate-950/80 px-4 text-xs font-medium text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-2.5 text-xs font-bold text-white shadow-glow hover:brightness-110"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          )}

          {activeTab === 'appearance' && (
            <div className="space-y-6">
              <h3 className="font-display text-base font-bold text-white">Appearance & Theme Mode</h3>

              <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
                <div>
                  <p className="text-xs font-bold text-white">Color Theme</p>
                  <p className="text-[11px] text-slate-400">Currently active theme: {theme.toUpperCase()}</p>
                </div>
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-xs font-bold text-white hover:bg-slate-700"
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-indigo-400" />}
                  Switch to {theme === 'dark' ? 'Light' : 'Dark'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-4">
              <h3 className="font-display text-base font-bold text-white mb-4">Notification Preferences</h3>

              <CheckboxRow label="Task Assignments & Mentions" desc="Receive real-time alerts when assigned a task" defaultChecked />
              <CheckboxRow label="Weekly Productivity Digest" desc="Receive weekly summary report via email" defaultChecked />
              <CheckboxRow label="Desktop Push Notifications" desc="Browser push alerts for task due dates" />
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <h3 className="font-display text-base font-bold text-white">API Credentials & Keys</h3>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
                <p className="text-xs font-bold text-slate-300">Live API Key</p>
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 font-mono text-xs text-indigo-300">
                  <span>{apiKey}</span>
                  <button onClick={handleCopyKey} className="text-slate-400 hover:text-white">
                    {copiedKey ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const TabButton = ({ id, label, icon: Icon, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-xs font-bold transition-all ${
      active
        ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/10 text-indigo-300 border border-indigo-500/30 shadow-sm'
        : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
    }`}
  >
    <Icon className="h-4 w-4" />
    <span>{label}</span>
  </button>
);

const CheckboxRow = ({ label, desc, defaultChecked }) => (
  <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
    <div>
      <p className="text-xs font-bold text-white">{label}</p>
      <p className="text-[11px] text-slate-400">{desc}</p>
    </div>
    <input type="checkbox" defaultChecked={defaultChecked} className="h-4 w-4 rounded border-slate-700 text-indigo-600" />
  </div>
);

export default SettingsPage;
