import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

const NotFoundPage = () => (
  <main className="flex min-h-[80vh] items-center justify-center px-6 text-slate-100 font-sans">
    <div className="relative max-w-md text-center animate-fade-in">
      <div className="pointer-events-none absolute -top-12 -left-12 h-36 w-36 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -right-12 h-36 w-36 rounded-full bg-purple-500/20 blur-3xl" />

      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 shadow-glow">
        <Compass className="h-8 w-8 text-indigo-400 animate-spin" style={{ animationDuration: '10s' }} />
      </div>

      <p className="font-display text-6xl font-extrabold text-gradient">404</p>
      <h1 className="mt-3 font-display text-xl font-bold tracking-tight text-white">Page Not Found</h1>
      <p className="mt-2 text-xs text-slate-400 leading-relaxed">
        The route you are searching for does not exist in workspace or was moved.
      </p>

      <div className="mt-8">
        <Link
          to="/dashboard"
          className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 text-xs font-bold text-white shadow-glow hover:brightness-110 active:scale-95 transition-all"
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  </main>
);

export default NotFoundPage;
