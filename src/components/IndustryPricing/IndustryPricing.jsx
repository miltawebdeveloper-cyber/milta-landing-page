import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Briefcase,
  Building2,
  Check,
  ChevronRight,
  Factory,
  HardHat,
  HeartPulse,
  LoaderCircle,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import BtnArrow from '../ui/BtnArrow';
import BtnLabel from '../ui/BtnLabel';
import { closing, industryPricing } from '../../data/content';
import { submitPriceRequest, validateEmail } from '../../lib/submitEstimate';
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

/*
 * Once a visitor has sent their email, every industry's price opens straight away for the
 * rest of the visit: remembered in this tab (sessionStorage) and, where the browser does
 * not allow that (some private modes), until the page is closed.
 */
const SENT_KEY = 'milta-price-request-sent';
let sentThisVisit = (() => {
  try {
    return sessionStorage.getItem(SENT_KEY) === '1';
  } catch {
    return false;
  }
})();
function rememberSent() {
  sentThisVisit = true;
  try {
    sessionStorage.setItem(SENT_KEY, '1');
  } catch {
    /* remembered until the page is closed */
  }
}

const STEP_MOTION = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.28, ease: EASE },
};

/**
 * The popup's first step: the visitor's email address. It is checked here, then sent to the
 * Milta team with the industry (src/lib/submitEstimate.js); `onSent` runs once it is
 * delivered. If sending fails the visitor stays here, sees why and can try again.
 */
function PriceRequestForm({ industry, emailRef, onSent }) {
  const [error, setError] = useState('');
  const [failure, setFailure] = useState('');
  const [sending, setSending] = useState(false);
  const { priceForm } = industryPricing;

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = form.elements.email.value;
    const problem = validateEmail(email);
    setError(problem);
    setFailure('');
    if (problem) {
      form.elements.email.focus();
      return;
    }
    setSending(true);
    try {
      await submitPriceRequest({ email, industry: industry.name, website: form.elements.website.value });
      onSent();
    } catch (err) {
      setFailure(err.message);
      setSending(false);
    }
  };

  return (
    <motion.form className="ind-gate" onSubmit={onSubmit} noValidate {...STEP_MOTION}>
      <p className="ind-gate__intro" id="ind-gate-intro">
        {priceForm.intro}
      </p>

      {/* The estimate form's field style (Closing.css): an underlined field that turns red
          and says why when it needs fixing */}
      <div className={`field${error ? ' field--error' : ''}`}>
        <label htmlFor="ind-gate-email">
          {closing.fields.email}
          <span className="field__req" aria-hidden="true">
            *
          </span>
        </label>
        <input
          ref={emailRef}
          id="ind-gate-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'ind-gate-email-error' : 'ind-gate-intro'}
          onChange={() => error && setError('')}
        />
        {error && (
          <p className="field__error" id="ind-gate-email-error">
            {error}
          </p>
        )}
      </div>

      {/* Spam trap: hidden from people and screen readers. A bot that fills it is told
          "sent", and nothing is emailed. */}
      <div className="ind-gate__trap" aria-hidden="true">
        <label htmlFor="ind-gate-website">Website</label>
        <input id="ind-gate-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {failure && (
        <p className="ind-gate__failure" role="alert">
          <AlertCircle size={18} strokeWidth={2} aria-hidden="true" />
          {failure}
        </p>
      )}

      <button type="submit" className="btn btn--primary btn--block ind-gate__submit" disabled={sending}>
        <BtnLabel>{priceForm.button}</BtnLabel>
        {sending ? (
          <span className="btn__icon" aria-hidden="true">
            <LoaderCircle size={18} className="spin" />
          </span>
        ) : (
          <BtnArrow />
        )}
      </button>
    </motion.form>
  );
}

/**
 * The price structure popup. It asks for the visitor's email first; once that has been sent
 * it shows the price. After one email, it opens on the price for the rest of the visit.
 */
function PriceStructureModal({ industry, onClose }) {
  const closeBtnRef = useRef(null);
  const emailRef = useRef(null);
  const showPriceFocus = useRef(false);
  const [sent, setSent] = useState(sentThisVisit);
  const Icon = INDUSTRY_ICONS[industry.key] ?? Factory;

  // On opening: the email field when it is asked for, otherwise the close button.
  useEffect(() => {
    (sentThisVisit ? closeBtnRef : emailRef).current?.focus();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const onSent = () => {
    rememberSent();
    showPriceFocus.current = true;
    setSent(true);
  };

  // When the price replaces the form, it takes the focus so screen readers announce it.
  const focusPrice = (el) => {
    if (el && showPriceFocus.current) {
      showPriceFocus.current = false;
      el.focus({ preventScroll: true });
    }
  };

  return (
    <motion.div
      className="ind-modal__backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="ind-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ind-modal-title"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ind-modal__head">
          <div className="ind-modal__id">
            <span className="ind-modal__icon" aria-hidden="true">
              <Icon size={20} strokeWidth={1.75} />
            </span>
            <h3 className="ind-modal__title" id="ind-modal-title">
              {industry.name}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="ind-modal__close"
            onClick={onClose}
            aria-label="Close price structure popup"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {sent ? (
            <motion.div key="price" className="ind-modal__price-box" ref={focusPrice} tabIndex={-1} {...STEP_MOTION}>
              <span className="ind-modal__starting">Fixed Price from</span>
              <div className="ind-modal__figure">
                <strong>{industryPricing.price}</strong>
              </div>
              <p className="ind-modal__summary">No hourly guesswork.</p>
            </motion.div>
          ) : (
            <PriceRequestForm key="form" industry={industry} emailRef={emailRef} onSent={onSent} />
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

/**
 * Pick Your Industry: Fixed Price from $499.
 * Split editorial layout: left rail with headline + vertical industry selector,
 * right card with the selected industry's services and "See Your Price Structure" CTA.
 */
export default function IndustryPricing() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalIndustry, setModalIndustry] = useState(null);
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
          <PriceStructureModal industry={modalIndustry} onClose={() => setModalIndustry(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
