import { Fragment } from 'react';
import { motion } from 'motion/react';
import { parseAccent } from '../../lib/parseAccent';

const EASE = [0.22, 1, 0.36, 1];

const wordVariants = {
  hidden: { y: '115%', rotate: 4 },
  show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE } },
};

/**
 * Heading whose words rise out of a mask one after another.
 * Plays on scroll-in, or when `trigger` becomes true if it is provided.
 */
export default function AnimatedHeading({
  as = 'h2',
  text,
  className = '',
  trigger,
  delay = 0,
  stagger = 0.07,
}) {
  const Tag = motion[as];
  const lines = parseAccent(text);
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const playProps =
    trigger === undefined
      ? { whileInView: 'show', viewport: { once: true, amount: 0.5 } }
      : { animate: trigger ? 'show' : 'hidden' };

  return (
    <Tag className={`anim-heading ${className}`} variants={container} initial="hidden" {...playProps}>
      {lines.map((line, li) => (
        <span className="anim-heading__line" key={li}>
          {line.map((word, wi) => (
            <Fragment key={wi}>
              <span className="word-mask">
                <motion.span className={`word${word.accent ? ' accent' : ''}`} variants={wordVariants}>
                  {word.text}
                </motion.span>
              </span>
              {wi < line.length - 1 && ' '}
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}
