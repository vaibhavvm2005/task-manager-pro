import { forwardRef } from 'react';

/**
 * Reusable text input with label + error message slots, styled with
 * glassmorphic form language and smooth focus transitions.
 */
const Input = forwardRef(({ label, error, icon: Icon, className = '', id, ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="mb-2 block text-xs font-semibold uppercase tracking-wider text-surface-50/50">
          {label}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-surface-50/35 transition-colors group-focus-within:text-accent-via" />
        )}
        <input
          ref={ref}
          id={id}
          className={`h-11 w-full rounded-xl border bg-panel2/80 text-sm font-medium text-surface-50 placeholder:text-surface-50/30 transition-all duration-200 focus-visible:outline-none backdrop-blur-sm ${
            Icon ? 'pl-11 pr-3.5' : 'px-3.5'
          } ${error ? 'border-red-500/60 focus:border-red-400' : 'border-border focus:border-accent-via/60 focus:shadow-[0_0_0_3px_rgba(168,85,247,0.1)]'} ${className}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-red-400">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
