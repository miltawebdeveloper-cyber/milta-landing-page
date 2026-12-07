import { motion } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1];

/** Fades and slides its children up when they scroll into view. */
export default function Reveal({
  as = 'div',
  children,
  delay = 0,
  y = 36,
  duration = 0.9,
  className,
  ...rest
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
