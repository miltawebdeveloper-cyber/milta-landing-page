import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  Building2,
  Check,
  ChevronRight,
  Factory,
  HardHat,
  HeartPulse,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import BtnArrow from '../ui/BtnArrow';
import BtnLabel from '../ui/BtnLabel';
import PriceGate from '../PriceGate/PriceGate';
import { industryPricing } from '../../data/content';
import './IndustryPricing.css';

const EASE = [0.22, 1, 0.36, 1];

const INDUSTRY_ICONS = {
  manufacturing: Factory,
  healthcare: HeartPulse,
  'retail-ecommerce': ShoppingBag,
  construction: HardHat,
  'real-estate': Building2,
  agencies: Briefcase,
  'transport-logistics': Truck,
};

/**
 * Pick Your Industry: Fixed Price from $499.
 * Split editorial layout: left rail with headline + vertical industry selector,
 * right card with the selected industry's services and "See Your Price Structure" CTA. That
 * button opens the price structure popup (PriceGate): the email form first, then the price.
 */
export default function IndustryPricing() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalIndustry, setModalIndustry] = useState(null);
  const closeModal = useCallback(() => setModalIndustry(null), []);
  const { industries } = industryPricing;
  const activeIndustry = industries[activeIndex];
  const ActiveIcon = INDUSTRY_ICONS[activeIndustry.key] ?? Factory;

  const onTabKey = (e, i) => {
    const last = industries.length - 1;
    const next = {
      ArrowDown: i === last ? 0 : i + 1,
      ArrowRight: i === last ? 0 : i + 1,
      ArrowUp: i === 0 ? last : i - 1,
      ArrowLeft: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActiveIndex(next);
    e.currentTarget.parentElement.children[next].focus();
  };

  return (
    <section className="section ind-pricing" id="industry-pricing">
      <div className="container ind-layout">
        <div className="ind-rail">
          <SectionHeading
            title={industryPricing.title}
            text={industryPricing.subheadline}
            align="left"
          />

          <Reveal y={24}>
            <div
              className="ind-tabs"
              role="tablist"
              aria-orientation="vertical"
              aria-label="Select your industry"
            >
              {industries.map((ind, i) => {
                const Icon = INDUSTRY_ICONS[ind.key] ?? Factory;
                const isActive = i === activeIndex;
                return (
                  <button
                    key={ind.key}
                    id={`ind-tab-${ind.key}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`ind-panel-${ind.key}`}
                    tabIndex={isActive ? 0 : -1}
                    className={`ind-tab${isActive ? ' is-active' : ''}`}
                    onClick={() => setActiveIndex(i)}
                    onKeyDown={(e) => onTabKey(e, i)}
                  >
                    <span className="ind-tab__left">
                      <span className="ind-tab__icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={1.8} />
                      </span>
                      <span className="ind-tab__name">{ind.name}</span>
                    </span>
                    <ChevronRight className="ind-tab__chevron" size={16} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <Reveal className="ind-stage" y={32} delay={0.08}>
          <AnimatePresence mode="wait">
            <motion.article
              key={activeIndustry.key}
              id={`ind-panel-${activeIndustry.key}`}
              role="tabpanel"
              aria-labelledby={`ind-tab-${activeIndustry.key}`}
              className="ind-card"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <header className="ind-card__head">
                <div className="ind-card__title-wrap">
                  <span className="ind-card__icon" aria-hidden="true">
                    <ActiveIcon size={24} strokeWidth={1.75} />
                  </span>
                  <h3 className="ind-card__title">{activeIndustry.name}</h3>
                </div>
              </header>

              <ul className="ind-card__list">
                {activeIndustry.services.map((service) => (
                  <li key={service} className="ind-card__item">
                    <span className="ind-card__check" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>

              <footer className="ind-card__foot">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => setModalIndustry(activeIndustry)}
                >
                  <BtnLabel>{industryPricing.button}</BtnLabel>
                  <BtnArrow />
                </button>
              </footer>
            </motion.article>
          </AnimatePresence>
        </Reveal>
      </div>

      <AnimatePresence>
        {modalIndustry && (
          <PriceGate
            section="industry"
            topic={modalIndustry.name}
            title={modalIndustry.name}
            icon={INDUSTRY_ICONS[modalIndustry.key] ?? Factory}
            price={{
              label: industryPricing.priceLabel,
              amount: industryPricing.price,
              summary: industryPricing.priceSummary,
            }}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
