import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

const NotFound = () => (
  <main className="flex min-h-[80vh] items-center justify-center px-6">
    <div className="relative max-w-md text-center animate-fade-in">
      <div className="pointer-events-none absolute -top-12 -left-12 h-36 w-36 rounded-full bg-accent-via/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -right-12 h-36 w-36 rounded-full bg-accent-to/20 blur-3xl" />

      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-border/80 bg-panel2/80 backdrop-blur-xl shadow-glow">
        <Compass className="h-8 w-8 text-accent-via animate-spin" style={{ animationDuration: '10s' }} />
      </div>
      <p className="font-display text-6xl font-extrabold text-gradient">404</p>
      <h1 className="mt-3 font-display text-xl font-bold tracking-tight text-surface-50">
        Page Not Found
      </h1>
      <p className="mt-2 text-sm text-surface-50/50 leading-relaxed">
        The page you are looking for has vanished into space or never existed.
      </p>
      <div className="mt-8">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-2xl bg-accent-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow hover:shadow-glow-lg transition-all duration-200 hover:brightness-110 active:scale-95"
        >
          Return to Workspace
        </Link>
      </div>
    </div>
  </main>
);

export default NotFound;
