import { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Text from '../ui/Text';
import { SERVICE_ICONS } from '../ui/serviceIcons';
import { howItWorks } from '../../data/content';
import './HowItWorks.css';

const EASE = [0.22, 1, 0.36, 1];
const STEP = 0.3; // seconds between one step lighting up and the next
const START = 0.2;

const MUTED = 'rgba(136, 147, 132, 1)';
const LINE = 'rgba(20, 36, 14, 0.2)';
const WHITE = 'rgba(255, 255, 255, 1)';
const GREEN = 'rgba(44, 112, 27, 1)';

/*
 * Three states per workflow: "idle" before the board scrolls into view, "shown" once
 * it has, and "lit" for the chosen workflow, whose steps light up one after another.
 */
const stepVariants = {
  idle: { opacity: 0, y: 14 },
  shown: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.6, ease: EASE } }),
  lit: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.6, ease: EASE } }),
};
const unlit = { backgroundColor: WHITE, borderColor: LINE, color: MUTED, transition: { duration: 0.3 } };
const nodeVariants = {
  idle: unlit,
  shown: unlit,
  lit: (i) => ({
    backgroundColor: GREEN,
    borderColor: GREEN,
    color: WHITE,
    transition: { delay: START + i * STEP, duration: 0.3 },
  }),
};
const fillVariants = {
  idle: { scale: 0, transition: { duration: 0.2 } },
  shown: { scale: 0, transition: { duration: 0.2 } },
  lit: (i) => ({ scale: 1, transition: { delay: START + i * STEP + 0.1, duration: STEP - 0.08, ease: 'linear' } }),
};

/**
 * 5. How It Works: 3 tabs and 3 columns. On desktop every column shows, the tabs head
 * the columns and the chosen one lights up; on tablets and phones the tabs switch
 * which column is shown.
 */
export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const { tabs } = howItWorks;
  const boardRef = useRef(null);
  const inView = useInView(boardRef, { once: true, amount: 0.3 });

  const onTabKey = (e, i) => {
    const last = tabs.length - 1;
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    e.currentTarget.parentElement.children[next].focus();
  };

  return (
    <section className="sheet how" id="how-it-works">
      <div className="container">
        <SectionHeading title={howItWorks.title} align="left" />

        <Reveal y={40}>
          <div className="how__board" ref={boardRef}>
            <div className="how__tabs">
              {tabs.map((tab, i) => {
                const Icon = SERVICE_ICONS[tab.key];
                const isActive = active === i;
                return (
                  <button
                    key={tab.key}
                    id={`how-tab-${tab.key}`}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls={`how-panel-${tab.key}`}
                    className={`how__tab${isActive ? ' is-active' : ''}`}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onTabKey(e, i)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="how-tab-bar"
                        className="how__tab-bar"
                        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className="how__tab-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <span className="how__tab-label">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="how__panels">
              {tabs.map((tab, i) => {
                const isActive = active === i;
                const last = tab.steps.length - 1;
                return (
                  <div
                    key={tab.key}
                    id={`how-panel-${tab.key}`}
                    role="group"
                    aria-labelledby={`how-tab-${tab.key}`}
                    className={`how-panel${isActive ? ' is-active' : ''}`}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                  >
                    <motion.ol
                      className="how-flow"
                      initial="idle"
                      animate={inView ? (isActive ? 'lit' : 'shown') : 'idle'}
                    >
                      {tab.steps.map((step, si) => (
                        <motion.li key={step} className="how-step" custom={si} variants={stepVariants}>
                          <motion.span
                            className="how-step__node"
                            custom={si}
                            variants={nodeVariants}
                            aria-hidden="true"
                          />
                          {si < last && (
                            <span className="how-step__link" aria-hidden="true">
                              <motion.span className="how-step__fill" custom={si} variants={fillVariants} />
                            </span>
                          )}
                          <p className="how-step__text">
                            <Text>{step}</Text>
                          </p>
                        </motion.li>
                      ))}
                    </motion.ol>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
