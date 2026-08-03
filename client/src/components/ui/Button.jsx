import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary:
    'bg-accent-gradient text-white shadow-glow hover:shadow-glow-lg hover:brightness-110 active:brightness-95 disabled:opacity-50 disabled:shadow-none',
  secondary:
    'bg-panel2 text-surface-50 border border-border hover:bg-panel3 hover:border-surface-50/20 disabled:opacity-50',
  ghost:
    'bg-transparent text-surface-50/70 hover:text-surface-50 hover:bg-panel2 disabled:opacity-50',
  danger:
    'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 hover:border-red-500/30 disabled:opacity-50',
  'ghost-danger':
    'bg-transparent text-surface-50/50 hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50',
};

const SIZES = {
  xs: 'h-7 px-2.5 text-[11px] gap-1 rounded-lg',
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-xl',
  md: 'h-10 px-4 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-base gap-2.5 rounded-2xl',
};

/**
 * Reusable button with variant/size presets and a built-in loading state.
 * Every interactive control in the app should route through this.
 */
const Button = forwardRef(
  ({ variant = 'primary', size = 'md', loading = false, icon: Icon, children, className = '', disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`inline-flex items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-none active:scale-[0.97] disabled:cursor-not-allowed disabled:active:scale-100 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          Icon && <Icon className="h-4 w-4" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
