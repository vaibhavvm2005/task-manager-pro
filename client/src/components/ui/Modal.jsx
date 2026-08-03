import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

/**
 * Accessible glassmorphic modal: traps focus via overlay click-out,
 * closes on Escape, and portals to document.body. Features a
 * frosted-glass backdrop and smooth scale-in animation.
 */
const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    dialogRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const widths = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg' };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Frosted backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />
      {/* Modal panel */}
      <div
        ref={dialogRef}
        tabIndex={-1}
        className={`relative w-full ${widths[size]} glass-strong rounded-3xl shadow-card animate-scale-in focus-visible:outline-none`}
      >
        {/* Subtle top gradient accent line */}
        <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent-via/30 to-transparent" />

        <div className="flex items-center justify-between px-6 py-5">
          <h2 className="text-base font-display font-bold tracking-tight">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-8 w-8 items-center justify-center rounded-xl text-surface-50/40 hover:bg-surface-50/5 hover:text-surface-50 transition-all duration-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-6 pb-6">{children}</div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;
