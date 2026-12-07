import { useCallback, useState } from 'react';
import { motion } from 'motion/react';
import { CalendarClock } from 'lucide-react';
import AnimatedHeading from '../ui/AnimatedHeading';
import Text from '../ui/Text';
import MeetingPopup from './MeetingPopup';
import { thankYou } from '../../data/content';
import './ThankYou.css';

const EASE = [0.22, 1, 0.36, 1];

const draw = (delay, duration) => ({
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { delay, duration, ease: EASE } },
});

/** Thank-You Page, shown at #thank-you after the estimate form is sent. */
export default function ThankYou({ ready }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const { before, link, after } = thankYou.text;

  return (
    <main className="thanks" id="top">
      <div className="container thanks__inner">
        <motion.div
          className="thanks__badge"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={ready ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.8, ease: EASE }}
          aria-hidden="true"
        >
          <span className="thanks__backdrop">
            <span />
            <span />
            <span />
          </span>
          <span className="thanks__pulse" />
          <motion.svg viewBox="0 0 96 96" initial="hidden" animate={ready ? 'show' : 'hidden'}>
            <motion.circle
              cx="48"
              cy="48"
              r="44"
              fill="none"
              stroke="#2c701b"
              strokeWidth="3"
              strokeLinecap="round"
              variants={draw(0.2, 0.9)}
            />
            <motion.path
              d="M29 50 L42 62 L67 35"
              fill="none"
              stroke="#2c701b"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={draw(0.85, 0.55)}
            />
          </motion.svg>
        </motion.div>

        <AnimatedHeading as="h1" className="thanks__title" text={thankYou.title} trigger={ready} delay={0.4} />

        <motion.p
          className="thanks__text"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
        >
          {before}
          <button type="button" className="thanks__link" onClick={() => setOpen(true)} aria-haspopup="dialog">
            <CalendarClock size={18} aria-hidden="true" />
            {link}
          </button>
          {after}
        </motion.p>

        <motion.p
          className="thanks__note"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.95, ease: EASE }}
        >
          <Text>{thankYou.note}</Text>
        </motion.p>
      </div>

      <MeetingPopup open={open} onClose={close} />
    </main>
  );
}
