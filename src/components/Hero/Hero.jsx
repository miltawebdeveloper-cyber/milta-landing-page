import { Fragment, useEffect, useRef, useState } from 'react';
import { animate, motion, useScroll, useTransform } from 'motion/react';
import { Clock, ShieldCheck, UserRoundCheck } from 'lucide-react';
import AnimatedHeading from '../ui/AnimatedHeading';
import BtnArrow from '../ui/BtnArrow';
import BtnLabel from '../ui/BtnLabel';
import { hero } from '../../data/content';
import { scrollToTarget } from '../../lib/lenis';
import teamLarge from '../../assets/hero/team-960.webp';
import teamSmall from '../../assets/hero/team-600.webp';
import booksPhoto from '../../assets/hero/books-360.webp';
import './Hero.css';

const EASE = [0.22, 1, 0.36, 1];

/* One icon per highlight, in the order they are written */
const HIGHLIGHT_ICONS = [UserRoundCheck, Clock, ShieldCheck];

const fadeUp = (ready, delay, y = 24) => ({
  initial: { opacity: 0, y },
  animate: ready ? { opacity: 1, y: 0 } : undefined,
  transition: { duration: 0.9, delay, ease: EASE },
});

/** Counts a range like "50-60%" up from zero, ending on the exact text. */
function CountUp({ text, play }) {
  const match = text.match(/^(\d+)-(\d+)%$/);
  const [shown, setShown] = useState(match ? '0-0%' : text);

  useEffect(() => {
    if (!play || !match) return undefined;
    const [, a, b] = match.map(Number);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(text);
      return undefined;
    }
    const controls = animate(0, 1, {
      duration: 1.8,
      delay: 0.3,
      ease: EASE,
      onUpdate: (t) => setShown(`${Math.round(a * t)}-${Math.round(b * t)}%`),
      onComplete: () => setShown(text),
    });
    return () => controls.stop();
  }, [play]); // eslint-disable-line react-hooks/exhaustive-deps

  return shown;
}

/**
 * 1. Hero: the headline at left; at right an arch-framed team photo with a round
 * bookkeeping inset and the savings card pinned over its corner.
 * Photos: Unsplash (free licence), stored in src/assets/hero.
 */
export default function Hero({ ready }) {
  const { savings } = hero;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="container hero__layout">
        <div className="hero__main">
          <AnimatedHeading as="h1" className="hero__title" text={hero.title} trigger={ready} delay={0.35} stagger={0.05} />

          <motion.p className="hero__subtitle" {...fadeUp(ready, 0.8)}>
            {hero.subtitle}
          </motion.p>

          <motion.div className="hero__cta-wrap" {...fadeUp(ready, 0.95)}>
            <a
              href="#estimate"
              className="btn btn--primary btn--pulse hero__cta"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#estimate');
              }}
            >
              <BtnLabel>{hero.button}</BtnLabel>
              <BtnArrow />
            </a>
          </motion.div>
        </div>

        <div className="hero__visual">
          {/* Plain pale green disc, behind everything */}
          <motion.span
            className="hero__halo"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 1.6, delay: 0.3, ease: EASE }}
          />

          {/* Arch-framed photo, revealed from the bottom up */}
          <motion.figure
            className="hero__photo"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={ready ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
          >
            <motion.img
              src={teamLarge}
              srcSet={`${teamSmall} 600w, ${teamLarge} 960w`}
              sizes="(max-width: 860px) 92vw, 460px"
              width="960"
              height="1200"
              alt=""
              fetchPriority="high"
              style={{ y: photoY }}
              initial={{ scale: 1.25 }}
              animate={ready ? { scale: 1.08 } : undefined}
              transition={{ duration: 1.8, delay: 0.2, ease: EASE }}
            />
          </motion.figure>

          {/* Round inset: the books themselves */}
          <motion.div
            className="hero__inset"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.9, delay: 1.25, ease: EASE }}
          >
            <img src={booksPhoto} width="360" height="360" alt="" loading="lazy" />
          </motion.div>

          {/* Savings card pinned over the photo's lower corner (drifts up a little on scroll) */}
          <motion.div className="hero__save-wrap" style={{ y: cardY }}>
            <motion.aside className="hero__save" {...fadeUp(ready, 1.05, 40)}>
              <div className="hero__save-top">
                <span className="hero__save-before">{savings.before}</span>
                {/* Two bars: the cost before and after. Decoration only. */}
                <span className="hero__bars" aria-hidden="true">
                  <motion.span
                    className="hero__bar hero__bar--before"
                    initial={{ scaleY: 0 }}
                    animate={ready ? { scaleY: 1 } : undefined}
                    transition={{ duration: 1, delay: 1.3, ease: EASE }}
                  />
                  <motion.span
                    className="hero__bar hero__bar--after"
                    initial={{ scaleY: 0 }}
                    animate={ready ? { scaleY: 1 } : undefined}
                    transition={{ duration: 1, delay: 1.6, ease: EASE }}
                  />
                </span>
              </div>
              <p className="hero__save-copy">
                <strong className="hero__save-figure">
                  <CountUp text={savings.figure} play={ready} />
                </strong>{' '}
                <span className="hero__save-after">{savings.after}</span>
              </p>
            </motion.aside>
          </motion.div>
        </div>
      </div>

      {/* One line, exactly as written; each phrase gets an icon and stays unbroken.
          The dots are kept for screen readers, the icons do the separating on screen. */}
      <motion.p className="container hero__highlights" {...fadeUp(ready, 1.25)}>
        {hero.highlights.split(' · ').map((item, i) => {
          const Icon = HIGHLIGHT_ICONS[i];
          return (
            <Fragment key={item}>
              {i > 0 && <span className="sr-only"> · </span>}
              <span className="hero__hl">
                {Icon && (
                  <span className="hero__hl-icon" aria-hidden="true">
                    <Icon size={16} strokeWidth={2} />
                  </span>
                )}
                {item}
              </span>
            </Fragment>
          );
        })}
      </motion.p>
    </section>
  );
}
