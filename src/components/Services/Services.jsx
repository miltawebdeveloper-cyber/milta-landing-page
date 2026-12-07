import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Check } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Magnetic from '../ui/Magnetic';
import BtnArrow from '../ui/BtnArrow';
import Text from '../ui/Text';
import { SERVICE_ICONS } from '../ui/serviceIcons';
import { services } from '../../data/content';
import { scrollToTarget } from '../../lib/lenis';
import './Services.css';

const EASE = [0.22, 1, 0.36, 1];

/** One pinned card. Cards further down the stack settle on top of it, so it eases back slightly. */
function StackCard({ item, i, total, progress }) {
  const Icon = SERVICE_ICONS[item.key];
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - 1 - i) * 0.04]);

  return (
    <div className="stack__item" style={{ '--i': i }}>
      <motion.article className={`svc svc--${i + 1}`} style={{ scale }}>
        <div className="svc__meta">
          <div className="svc__top">
            <span className="svc__icon" aria-hidden="true">
              <Icon size={24} strokeWidth={1.75} />
            </span>
          </div>
          <h3 className="svc__title">{item.title}</h3>
        </div>

        <ul className="svc__list">
          {item.points.map((point, p) => (
            <motion.li
              key={point}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.7, delay: 0.1 + p * 0.08, ease: EASE }}
            >
              <span className="svc__check" aria-hidden="true">
                <Check size={13} strokeWidth={3} />
              </span>
              <span>
                <Text>{point}</Text>
              </span>
            </motion.li>
          ))}
        </ul>
      </motion.article>
    </div>
  );
}

/** 4. Our Services: three cards that stack as you scroll, then the call to action. */
export default function Services() {
  const stackRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });
  const total = services.items.length;

  return (
    <section className="section services" id="services">
      <div className="container">
        <SectionHeading title={services.title} align="left" />

        <div className="stack" ref={stackRef} style={{ '--n': total }}>
          {services.items.map((item, i) => (
            <StackCard key={item.key} item={item} i={i} total={total} progress={scrollYProgress} />
          ))}
        </div>

        <Reveal className="services__cta" delay={0.1} y={20}>
          <Magnetic>
            <a
              href="#estimate"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('#estimate');
              }}
            >
              {services.button}
              <BtnArrow />
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
