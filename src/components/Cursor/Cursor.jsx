import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import './Cursor.css';

const TEXT_FIELDS = 'input, textarea, select, [contenteditable="true"]';
const BUTTONS = '.btn';
const INTERACTIVE = 'a, button, label, [role="button"], .how-panel';

/**
 * Custom cursor for mouse users: a small dot on the pointer and a ring that trails it.
 * The ring grows over links and buttons and gets out of the way over form fields
 * (the normal text cursor shows there). Not shown on touch screens or when the
 * visitor prefers reduced motion; the normal cursor is used then.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState('default');
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 420, damping: 36, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 420, damping: 36, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(fine.matches && !calm.matches);
    update();
    fine.addEventListener('change', update);
    calm.addEventListener('change', update);
    return () => {
      fine.removeEventListener('change', update);
      calm.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const root = document.documentElement;
    root.classList.add('has-cursor');

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e) => {
      const el = e.target instanceof Element ? e.target : null;
      if (!el) return;
      if (el.closest(TEXT_FIELDS)) setMode('text');
      else if (el.closest(BUTTONS)) setMode('button');
      else if (el.closest(INTERACTIVE)) setMode('link');
      else setMode('default');
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    root.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      root.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      root.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div
      className={`cursor cursor--${mode}${visible ? ' is-visible' : ''}${pressed ? ' is-pressed' : ''}`}
      aria-hidden="true"
    >
      <motion.span className="cursor__ring" style={{ x: ringX, y: ringY }}>
        <span className="cursor__ring-shape" />
      </motion.span>
      <motion.span className="cursor__dot" style={{ x, y }}>
        <span className="cursor__dot-shape" />
      </motion.span>
    </div>
  );
}
