import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'motion/react';
import { stats } from '../../data/content';
import './Stats.css';

const EASE = [0.22, 1, 0.36, 1];

/** Counts a figure like "1,000+" up from zero once it is in view, ending on the exact text. */
function CountUp({ text }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const match = text.match(/^([\d,]+)(.*)$/);
  const [shown, setShown] = useState(match ? `0${match[2]}` : text);

  useEffect(() => {
    if (!inView || !match) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(text);
      return undefined;
    }
    const end = Number(match[1].replace(/,/g, ''));
    const controls = animate(0, end, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => setShown(`${Math.round(v).toLocaleString('en-US')}${match[2]}`),
      onComplete: () => setShown(text),
    });
    return () => controls.stop();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className="stats__figure">
      {/* Screen readers get the final figure; the counting digits are for the eye only */}
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

/**
 * Figures row right after the banner: four figures in the display serif in the logo's deep
 * green, each counting up as it comes into view, with its label below. Four across on
 * computers, two by two on tablets and phones. The figures are `stats` in content.js.
 */
export default function Stats() {
  return (
    <section className="stats" aria-label="Milta in numbers">
      <ul className="container stats__list">
        {stats.map((item, i) => (
          <motion.li
            key={item.label}
            className="stats__item"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
          >
            <CountUp text={item.figure} />
            <span className="stats__label">{item.label}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
