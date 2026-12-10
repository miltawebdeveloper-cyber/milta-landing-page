import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import AnimatedHeading from '../ui/AnimatedHeading';
import Reveal from '../ui/Reveal';
import Text from '../ui/Text';
import { faq } from '../../data/content';
import { usePricesUnlocked } from '../../lib/priceUnlock';
import './Faq.css';

const EASE = [0.22, 1, 0.36, 1];

/** An answer is a string, or a list of text blocks and name lists. */
function Answer({ a }) {
  const blocks = typeof a === 'string' ? [a] : a;
  return blocks.map((block, i) =>
    typeof block === 'string' ? (
      <p key={i}>
        <Text>{block}</Text>
      </p>
    ) : (
      <div key={i} className="faq__tools">
        {block.label && <h4 className="faq__tools-label">{block.label}</h4>}
        <ul>
          {block.list.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    ),
  );
}

/** An answer that gives a price shown only after an email: without it until then. */
function ItemAnswer({ item }) {
  const unlocked = usePricesUnlocked(item.locked?.section);
  return <Answer a={item.locked && !unlocked ? item.locked.a : item.a} />;
}

/** 9. FAQ: the title pinned on the left, a ruled list of questions on the right. */
export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section faq" id="faq">
      <div className="container faq__grid">
        <div className="faq__aside">
          <AnimatedHeading as="h2" className="faq__title" text={faq.title} />
        </div>

        <div className="faq__list">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.06} y={24} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    className="faq__question"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="faq__q">{item.q}</span>
                    <span className="faq__icon" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      className="faq__answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <div className="faq__answer-inner">
                        <ItemAnswer item={item} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
