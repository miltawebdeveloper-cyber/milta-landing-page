import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { thankYou } from '../../data/content';
import { getLenis } from '../../lib/lenis';

const EASE = [0.22, 1, 0.36, 1];

const draw = (delay, duration) => ({
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { delay, duration, ease: EASE } },
});

/**
 * The small pop-up shown once the estimate form is sent: a tick, the thank-you line and a
 * close button. Closes with the button, Escape, or a click outside the card.
 */
export default function SentPopup({ open, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    root.classList.add('menu-open');
    getLenis()?.stop();
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      // The close button is the only control: keep keyboard focus on it.
      if (e.key === 'Tab') {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      root.classList.remove('menu-open');
      getLenis()?.start();
    };
  }, [open, onClose]);

  // Rendered into <body> so it layers above the fixed navbar.
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="sent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            className="sent__card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sent-title"
            aria-describedby="sent-text"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <button ref={closeRef} type="button" className="sent__close" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>

            <span className="sent__tick" aria-hidden="true">
              <motion.svg viewBox="0 0 48 48" initial="hidden" animate="show">
                <motion.path
                  d="M14 25 L21 32 L34 17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  variants={draw(0.25, 0.5)}
                />
              </motion.svg>
            </span>

            <h2 className="sent__title" id="sent-title">
              {thankYou.title}
            </h2>
            <p className="sent__text" id="sent-text">
              {thankYou.popup}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
