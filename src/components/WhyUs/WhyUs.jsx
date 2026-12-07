import { motion } from 'motion/react';
import { Clock, MapPin, MonitorCog, UserRoundCheck } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import AnimatedHeading from '../ui/AnimatedHeading';
import Text from '../ui/Text';
import { security, why } from '../../data/content';
import './WhyUs.css';

const WHY_ICONS = [UserRoundCheck, Clock, MonitorCog, MapPin];
const EASE = [0.22, 1, 0.36, 1];

/** The shield at the heart of the seal, drawn on as it scrolls in. */
function Shield() {
  const draw = (delay) => ({
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 1.4, delay, ease: EASE },
  });
  return (
    <svg className="core__shield" viewBox="0 0 24 24" aria-hidden="true">
      <motion.path
        d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
        {...draw(0.3)}
      />
      <motion.path d="m9 12 2 2 4-4" {...draw(1.2)} />
    </svg>
  );
}

/**
 * 7. Why Work With Us and 8. Data Security as one orbit: Data Security is a large seal
 * at the centre, and the four reasons sit around it, each wired to it by a fine line,
 * over faint rings that ripple out from the seal.
 */
export default function WhyUs() {
  return (
    <section className="sheet why" id="why-us">
      <div className="container">
        <SectionHeading title={why.title} align="center" />

        <div className="orbit">
          <svg className="orbit__rings" viewBox="0 0 1400 1400" aria-hidden="true">
            {[330, 420, 510, 600, 690].map((r) => (
              <circle key={r} cx="700" cy="700" r={r} />
            ))}
          </svg>

          <ul className="orbit__points">
            {why.items.map((item, i) => {
              const Icon = WHY_ICONS[i] ?? UserRoundCheck;
              const fromLeft = i % 2 === 0;
              return (
                <motion.li
                  key={item}
                  className={`orbit__point orbit__point--${fromLeft ? 'left' : 'right'}`}
                  initial={{ opacity: 0, x: fromLeft ? -28 : 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                  transition={{ duration: 0.9, delay: 0.25 + i * 0.1, ease: EASE }}
                >
                  <span className="orbit__node" aria-hidden="true">
                    <Icon size={21} strokeWidth={1.75} />
                  </span>
                  <p>
                    <Text>{item}</Text>
                  </p>
                </motion.li>
              );
            })}
          </ul>

          <motion.div
            className="core"
            id="data-security"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <svg className="core__ticks" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="97" />
            </svg>
            <div className="core__disc">
              <span className="core__badge">
                <Shield />
              </span>
              <AnimatedHeading as="h2" className="core__title" text={security.title} />
              <p className="core__text">
                <Text>{security.text}</Text>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
