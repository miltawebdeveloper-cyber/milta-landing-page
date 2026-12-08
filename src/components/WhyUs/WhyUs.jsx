import { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, MonitorCog, UserRoundCheck } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import AnimatedHeading from '../ui/AnimatedHeading';
import Reveal from '../ui/Reveal';
import BtnArrow from '../ui/BtnArrow';
import BtnLabel from '../ui/BtnLabel';
import Text from '../ui/Text';
import { security, why } from '../../data/content';
import { scrollToTarget } from '../../lib/lenis';
import './WhyUs.css';

const WHY_ICONS = [UserRoundCheck, Clock, MonitorCog, MapPin];
const EASE = [0.22, 1, 0.36, 1];
/** The card that starts out filled, as in the reference (bottom-left). */
const START_CARD = 2;

/** The Data Security shield, drawn on as it scrolls in. */
function Shield() {
  const draw = (delay) => ({
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 1.4, delay, ease: EASE },
  });
  return (
    <svg className="why__shield" viewBox="0 0 24 24" aria-hidden="true">
      <motion.path
        d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
        {...draw(0.3)}
      />
      <motion.path d="m9 12 2 2 4-4" {...draw(1.2)} />
    </svg>
  );
}

/**
 * 7. Why Work With Us and 8. Data Security. At left the title, Data Security and the call
 * to action; at right the four reasons as staggered cards. One card is filled green, and
 * the fill glides to whichever card is pointed at (or tapped).
 */
export default function WhyUs() {
  const [active, setActive] = useState(START_CARD);

  return (
    <section className="sheet why" id="why-us">
      <div className="container why__layout">
        <div className="why__intro">
          <SectionHeading title={why.title} align="left" />

          <Reveal className="why__security" id="data-security" delay={0.15} y={24}>
            <div className="why__security-head">
              <span className="why__badge">
                <Shield />
              </span>
              <AnimatedHeading as="h3" className="why__security-title" text={security.title} />
            </div>
            <p className="why__security-text">
              <Text>{security.text}</Text>
            </p>
          </Reveal>

          <Reveal className="why__cta" delay={0.3} y={20}>
            <a
              href="#estimate"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#estimate');
              }}
            >
              <BtnLabel>{why.button}</BtnLabel>
              <BtnArrow />
            </a>
          </Reveal>
        </div>

        <ul className="why__grid">
          {why.items.map((item, i) => {
            const Icon = WHY_ICONS[i] ?? UserRoundCheck;
            const isActive = active === i;
            return (
              <motion.li
                key={item}
                className={`why-card${i === 0 ? ' why-card--tint' : ''}${isActive ? ' is-active' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease: EASE }}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                {isActive && (
                  <motion.span
                    className="why-card__fill"
                    layoutId="why-fill"
                    style={{ borderRadius: 22 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                    aria-hidden="true"
                  />
                )}
                <span className="why-card__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.7} />
                </span>
                <p className="why-card__text">
                  <Text>{item}</Text>
                </p>
                <svg className="why-card__arrow" viewBox="0 0 44 12" aria-hidden="true">
                  <path d="M1 6h41M37 1l5 5-5 5" />
                </svg>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
