import { useEffect } from 'react';

/**
 * Fires `callback` when `key` is pressed, unless the user is currently
 * typing in an input/textarea/select or holding a modifier key.
 */
export const useKeyboardShortcut = (key, callback) => {
  useEffect(() => {
    const handler = (e) => {
      const tag = document.activeElement?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      const hasModifier = e.metaKey || e.ctrlKey || e.altKey;

      if (!isTyping && !hasModifier && e.key.toLowerCase() === key.toLowerCase()) {
        e.preventDefault();
        callback();
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [key, callback]);
};
