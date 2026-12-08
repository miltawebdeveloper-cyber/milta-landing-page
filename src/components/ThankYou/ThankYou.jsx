import { motion } from 'motion/react';
import AnimatedHeading from '../ui/AnimatedHeading';
import BtnArrow from '../ui/BtnArrow';
import BtnLabel from '../ui/BtnLabel';
import { thankYou } from '../../data/content';
import { goHome } from '../../lib/route';
import './ThankYou.css';

const EASE = [0.22, 1, 0.36, 1];

const draw = (delay, duration) => ({
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { delay, duration, ease: EASE } },
});

/**
 * Thank-You Page, shown at #thank-you once the estimate form is sent: a tick that draws
 * itself in a pale-green circle, the headline and the line below it (`thankYou` in
 * content.js), and a button back to the home page. Centred on white.
 */
export default function ThankYou() {
  return (
    <section className="thanks">
      <div className="container thanks__inner">
        <motion.div
          className="thanks__badge"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
          aria-hidden="true"
        >
          <motion.svg viewBox="0 0 64 64" initial="hidden" animate="show">
            <motion.path
              d="M18 33 L28 43 L47 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={draw(0.45, 0.6)}
            />
          </motion.svg>
        </motion.div>

        <AnimatedHeading as="h1" className="thanks__title" text={thankYou.title} trigger delay={0.3} />

        <motion.p
          className="thanks__text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
        >
          {thankYou.text}
        </motion.p>

        <motion.div
          className="thanks__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
        >
          <a
            href="./"
            className="btn btn--primary"
            onClick={(e) => {
              e.preventDefault();
              goHome();
            }}
          >
            <BtnLabel>Back to home</BtnLabel>
            <BtnArrow />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
