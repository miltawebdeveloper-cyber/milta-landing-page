import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { getLenis } from '../../lib/lenis';
import './BackToTop.css';

const EASE = [0.22, 1, 0.36, 1];

/** Round "back to top" button that appears once the page is scrolled; its ring fills with progress. */
export default function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > 900));

  const toTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          className="to-top"
          aria-label="Back to top"
          onClick={toTop}
          initial={{ opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 16 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <svg className="to-top__ring" viewBox="0 0 52 52" aria-hidden="true">
            <circle className="to-top__track" cx="26" cy="26" r="24" />
            <motion.circle className="to-top__progress" cx="26" cy="26" r="24" style={{ pathLength: scrollYProgress }} />
          </svg>
          <span className="to-top__arrow" aria-hidden="true">
            <ArrowUp size={18} />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
