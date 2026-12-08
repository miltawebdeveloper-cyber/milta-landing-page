import { Fragment, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Clock, ShieldCheck, UserRoundCheck } from 'lucide-react';
import AnimatedHeading from '../ui/AnimatedHeading';
import BtnArrow from '../ui/BtnArrow';
import BtnLabel from '../ui/BtnLabel';
import { hero } from '../../data/content';
import { scrollToTarget } from '../../lib/lenis';
import bannerLarge from '../../assets/hero/banner-960.webp';
import bannerSmall from '../../assets/hero/banner-600.webp';
import './Hero.css';

const EASE = [0.22, 1, 0.36, 1];

/* One icon per highlight, in the order they are written */
const HIGHLIGHT_ICONS = [UserRoundCheck, Clock, ShieldCheck];

const fadeUp = (ready, delay, y = 24) => ({
  initial: { opacity: 0, y },
  animate: ready ? { opacity: 1, y: 0 } : undefined,
  transition: { duration: 0.9, delay, ease: EASE },
});

/**
 * 1. Hero banner. Left, on white: the headline, the short text, the three highlights and the
 * button. Right: the accounting photo (an accountant reviewing a chart on a tablet, with
 * reports and a calculator) running to the edge of the screen, its left side cut
 * into a chevron with a deep-green band along it. (The savings line runs in the strip above
 * the header: components/Ticker.) Photo: Unsplash (free licence), stored in src/assets/hero.
 */
export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero__banner">
        <div className="container hero__layout">
          <div className="hero__main">
            <AnimatedHeading as="h1" className="hero__title" text={hero.title} trigger={ready} delay={0.35} stagger={0.05} />

            <motion.p className="hero__subtitle" {...fadeUp(ready, 0.8)}>
              {hero.subtitle}
            </motion.p>

            {/* The three highlights, exactly as written; each phrase gets an icon and stays
                unbroken. The dots are kept for screen readers, the icons separate on screen. */}
            <motion.p className="hero__highlights" {...fadeUp(ready, 0.9)}>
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

            <motion.div className="hero__cta-wrap" {...fadeUp(ready, 1)}>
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
            {/* The band and the photo share the chevron shape; the photo sits a little to the
                right so the band shows along its edge. Revealed with a wipe from the right. */}
            <motion.div
              className="hero__panel"
              initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
              animate={ready ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
              transition={{ duration: 1.3, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
            >
              <span className="hero__band" aria-hidden="true" />
              <figure className="hero__photo">
                <motion.img
                  src={bannerLarge}
                  srcSet={`${bannerSmall} 600w, ${bannerLarge} 960w`}
                  sizes="(max-width: 860px) 100vw, 50vw"
                  width="960"
                  height="1200"
                  alt=""
                  fetchPriority="high"
                  style={{ y: photoY }}
                  initial={{ scale: 1.2 }}
                  animate={ready ? { scale: 1.06 } : undefined}
                  transition={{ duration: 1.8, delay: 0.15, ease: EASE }}
                />
              </figure>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
