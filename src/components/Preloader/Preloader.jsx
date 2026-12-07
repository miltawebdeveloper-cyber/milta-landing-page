import { useEffect, useRef, useState } from 'react';
import { animate, motion } from 'motion/react';
import Logo from '../ui/Logo';
import './Preloader.css';

const EASE = [0.76, 0, 0.24, 1];

export default function Preloader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('is-loading');
    window.scrollTo(0, 0);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer;
    const controls = animate(0, 100, {
      duration: reduce ? 0.2 : 1.8,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setProgress(Math.round(v)),
      onComplete: () => {
        timer = setTimeout(() => doneRef.current(), reduce ? 0 : 250);
      },
    });

    return () => {
      controls.stop();
      clearTimeout(timer);
      root.classList.remove('is-loading');
    };
  }, []);

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 1, ease: EASE } }}
      role="status"
      aria-label="Loading"
    >
      <motion.div
        className="preloader__inner"
        exit={{ opacity: 0, y: -40, transition: { duration: 0.5, ease: EASE } }}
      >
        <motion.div
          className="preloader__logo"
          initial={{ scale: 0.85, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Logo height={96} />
        </motion.div>
        <div className="preloader__bar">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      </motion.div>
      <div className="preloader__glow" aria-hidden="true" />
    </motion.div>
  );
}
