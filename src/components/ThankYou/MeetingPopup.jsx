import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import Text from '../ui/Text';
import { thankYou } from '../../data/content';
import { getLenis } from '../../lib/lenis';

const EASE = [0.22, 1, 0.36, 1];
const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, iframe, [tabindex]:not([tabindex="-1"])';

/**
 * The thank-you page's pop-up form section. Its contents are still placeholders in
 * the content document; the meeting form (and the price value) go inside .popup__body.
 */
export default function MeetingPopup({ open, onClose }) {
  const cardRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    const root = document.documentElement;
    root.classList.add('menu-open');
    getLenis()?.stop();
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !cardRef.current) return;
      // Keep keyboard focus inside the pop-up while it is open.
      const items = [...cardRef.current.querySelectorAll(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      root.classList.remove('menu-open');
      getLenis()?.start();
      previous?.focus?.();
    };
  }, [open, onClose]);

  // Rendered into <body> so it layers above the fixed navbar.
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="popup"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={cardRef}
            className="popup__card"
            role="dialog"
            aria-modal="true"
            aria-label={thankYou.text.link}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <button ref={closeRef} type="button" className="popup__close" onClick={onClose} aria-label="Close">
              <X size={20} />
            </button>
            <div className="popup__body">
              {[thankYou.text.link, thankYou.note].map((line) => (
                <p key={line}>
                  <Text>{line}</Text>
                </p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
