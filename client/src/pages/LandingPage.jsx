import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Zap,
  Shield,
  Layers,
  Users,
  BarChart3,
  ChevronDown,
  Star,
  Command,
  LayoutDashboard,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const FEATURES = [
  {
    icon: Zap,
    title: 'Linear Velocity Engine',
    desc: 'Lightning fast keyboard-first workflow with Instant Command Palette (⌘K) and sub-50ms sync.',
    color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
  {
    icon: Layers,
    title: 'Multi-View Task Management',
    desc: 'Switch effortlessly between Kanban Drag & Drop, List, Grid, Calendar, and Timeline Gantt views.',
    color: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Telemetry Analytics',
    desc: 'Automated velocity metrics, task burnup charts, and productivity heatmaps.',
    color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
  {
    icon: Users,
    title: 'Team Collaboration & Mentions',
    desc: 'Assign subtasks, drop attachments, thread comments, and invite team members in seconds.',
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
];

const TESTIMONIALS = [
  {
    quote: 'Task Manager Pro completely replaced Jira and Notion for our 40-person engineering team. The Linear-style UI is stunning.',
    author: 'Elena Rostova',
    role: 'VP of Product at Vercel',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
  },
  {
    quote: 'The ⌘K command palette and subtasks checklist make managing complex roadmaps an absolute joy.',
    author: 'Marcus Vance',
    role: 'Design Lead at Raycast',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
  },
];

const PRICING_TIERS = [
  {
    name: 'Starter',
    price: '$0',
    desc: 'Perfect for individuals and solo developers.',
    features: ['Up to 50 active tasks', 'Kanban & List views', 'Command Palette (⌘K)', 'Community support'],
    cta: 'Start Free',
    popular: false,
  },
  {
    name: 'Pro Team',
    price: '$12',
    period: '/member/mo',
    desc: 'For high-velocity teams building ambitious products.',
    features: ['Unlimited tasks & subtasks', 'All 5 Views (Kanban, Calendar, Timeline)', 'Analytics & Velocity Heatmaps', 'Unlimited File Attachments', '24/7 Priority Support'],
    cta: 'Get Started Pro',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '$29',
    period: '/member/mo',
    desc: 'Custom security, SAML SSO, and dedicated support.',
    features: ['Dedicated database cluster', 'Custom API Rate Limits', 'SSO / SAML authentication', 'Audit log retention', 'Dedicated Solutions Engineer'],
    cta: 'Contact Sales',
    popular: false,
  },
];

const FAQS = [
  { q: 'How does the Task Manager Pro trial work?', a: 'You get full access to Pro features for 14 days without entering a credit card.' },
  { q: 'Can I import tasks from Jira or Notion?', a: 'Yes! We support 1-click JSON and CSV imports from Jira, Trello, and Notion.' },
  { q: 'Is there a keyboard-first workflow?', a: 'Absolutely. Press ⌘K anywhere to search tasks, change views, create items, or trigger commands.' },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { demoLogin } = useAuth();
  const [openFaq, setOpenFaq] = useState(null);

  const handleDemoClick = () => {
    demoLogin();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-bg-dark text-slate-100 font-sans selection:bg-indigo-500/30">
      {/* Header Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-glow">
              <CheckCircle2 className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              Task Manager <span className="text-gradient">Pro</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleDemoClick}
              className="text-xs font-semibold text-slate-300 hover:text-white transition-colors"
            >
              Demo Preview
            </button>
            <Link
              to="/login"
              className="text-xs font-semibold text-slate-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-xs font-bold text-white shadow-glow hover:brightness-110 transition-all"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 text-center px-6">
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-cyan-500/5 blur-3xl" />

        <div className="mx-auto max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 shadow-glow">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Product Hunt #1 Product of the Day</span>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl leading-tight">
            The task manager designed for <span className="text-gradient">high-velocity</span> teams.
          </h1>

          <p className="mx-auto max-w-2xl text-base text-slate-400 sm:text-lg leading-relaxed">
            A software application inspired by Linear, Raycast, and Notion. Keyboard-driven task tracking, subtasks, multi-view boards, analytics, and instant collaboration.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={handleDemoClick}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-7 py-3.5 font-bold text-white shadow-glow hover:brightness-110 active:scale-95 transition-all text-sm"
            >
              Launch Live App <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/register"
              className="flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-7 py-3.5 font-bold text-slate-200 hover:border-slate-600 hover:text-white transition-all text-sm"
            >
              Create Account
            </Link>
          </div>
        </div>

        {/* Product UI Mockup Box */}
        <div className="mx-auto mt-16 max-w-6xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90 shadow-2xl backdrop-blur-2xl p-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 px-2">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-xs font-mono text-slate-500">taskmanager.pro/dashboard</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left p-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
              <div className="flex justify-between text-xs font-bold text-indigo-400">
                <span>⚡ Backlog</span>
                <span>3</span>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 text-xs font-semibold text-white">
                Build JWT authentication & OAuth
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 text-xs font-semibold text-white">
                Framer Motion page transitions
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
              <div className="flex justify-between text-xs font-bold text-amber-400">
                <span>🔥 In Progress</span>
                <span>2</span>
              </div>
              <div className="rounded-xl border border-indigo-500/40 bg-indigo-500/10 p-3 text-xs font-semibold text-white shadow-glow">
                Linear-style ⌘K Command Palette
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 text-xs font-semibold text-white">
                Subtasks checklist & progress ring
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
              <div className="flex justify-between text-xs font-bold text-emerald-400">
                <span>✨ Completed</span>
                <span>5</span>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 text-xs font-semibold text-slate-400 line-through">
                Design system tokens & glassmorphism
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 text-xs font-semibold text-slate-400 line-through">
                Multi-view Kanban, List, Calendar
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-slate-950/60 px-6 border-t border-b border-slate-800">
        <div className="mx-auto max-w-6xl text-center space-y-4 mb-16">
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
            Built for modern engineering & product teams.
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Every feature is crafted to maximize focus, speed up iteration, and eliminate project noise.
          </p>
        </div>

        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-card backdrop-blur-xl hover:border-slate-700 transition-all space-y-3"
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${f.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-white">{f.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 text-center">
        <div className="mx-auto max-w-5xl space-y-12">
          <h2 className="font-display text-3xl font-extrabold text-white">Loved by founders & leaders</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-card space-y-4 backdrop-blur-xl"
              >
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm font-medium text-slate-200 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 pt-2">
                  <img src={t.avatar} alt={t.author} className="h-10 w-10 rounded-full object-cover border border-indigo-500/30" />
                  <div>
                    <p className="text-xs font-bold text-white">{t.author}</p>
                    <p className="text-[11px] text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-slate-950/60 px-6 border-t border-slate-800">
        <div className="mx-auto max-w-6xl text-center space-y-4 mb-16">
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">Simple, transparent pricing.</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto">Start free today. Upgrade as your team grows.</p>
        </div>

        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRICING_TIERS.map((tier, i) => (
            <div
              key={i}
              className={`relative flex flex-col rounded-3xl p-6 shadow-card backdrop-blur-xl border ${
                tier.popular
                  ? 'border-indigo-500 bg-gradient-to-b from-indigo-500/10 via-slate-900 to-slate-900 shadow-glow'
                  : 'border-slate-800 bg-slate-900/70'
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-3 py-0.5 text-[10px] font-bold text-white shadow-glow">
                  Most Popular
                </span>
              )}

              <h3 className="font-display text-lg font-bold text-white">{tier.name}</h3>
              <p className="mt-1 text-xs text-slate-400">{tier.desc}</p>

              <div className="my-6">
                <span className="font-display text-4xl font-extrabold text-white">{tier.price}</span>
                {tier.period && <span className="text-xs text-slate-400">{tier.period}</span>}
              </div>

              <ul className="space-y-3 text-xs text-slate-300 flex-1 mb-6">
                {tier.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleDemoClick}
                className={`w-full rounded-2xl py-3 text-xs font-bold transition-all ${
                  tier.popular
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-glow hover:brightness-110'
                    : 'border border-slate-700 bg-slate-800 text-white hover:border-slate-600'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-12 px-6 text-xs text-slate-500 text-center">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-600 text-white font-bold text-xs">
              ⚡
            </div>
            <span className="font-display font-bold text-white">Task Manager Pro</span>
          </div>
          <p>© 2026 Task Manager Pro Inc. Designed for high-velocity teams.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
