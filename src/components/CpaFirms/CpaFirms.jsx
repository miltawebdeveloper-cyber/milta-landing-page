import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Layers, Minus, Phone, Plus, ShieldCheck } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import BtnArrow from '../ui/BtnArrow';
import BtnLabel from '../ui/BtnLabel';
import PriceGate from '../PriceGate/PriceGate';
import { SERVICE_ICONS } from '../ui/serviceIcons';
import { scrollToTarget } from '../../lib/lenis';
import { pricesUnlocked, usePricesUnlocked } from '../../lib/priceUnlock';
import { closing, cpaFirms, footer } from '../../data/content';
import './CpaFirms.css';

const EASE = [0.22, 1, 0.36, 1];
const SWAP_MOTION = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.25, ease: EASE },
};
const NEED_ICONS = { ...SERVICE_ICONS, mix: Layers };
// "Talk to My Account Manager" calls the US office (the number in the footer).
const US_OFFICE = footer.offices.find((office) => office.label === 'USA:') ?? footer.offices[0];
// The estimate form's "Service of interest" choice for firms, when the form offers it.
const FIRM_SERVICE = closing.serviceOptions.find((option) => option === 'CPA Services');

/** Sets a form field as typing would, so the form also clears any message shown on it. */
function fillField(field, value) {
  const proto = Object.getPrototypeOf(field);
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(field, value);
  field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
}

/** One question: its text, then its choices (radio buttons styled as tiles or a selector). */
function Question({ text, children }) {
  return (
    <fieldset className="cpa-question">
      <legend className="cpa-question__text">{text}</legend>
      {children}
    </fieldset>
  );
}

/**
 * 5c. For CPA and Accounting Firms, set like the industry picker. One white board: at left
 * "What do you need help with?" (tiles that tick when chosen) and the Client accounts box
 * (a number, with − and + beside it); at right, on pale green, the partner plan they add up
 * to, the rate and the two actions. The plan changes as soon as a choice does, right beside
 * the choices (below them on phones). Under the board, what we do for firms and how it
 * works, side by side.
 *
 * The rate ($12 per hour) is shown as Your Industry. Your Fixed Price. shows its price: "See
 * Your Price Structure" opens the price structure popup (PriceGate), which asks for a
 * business email first. Until one has been sent here, the rate is nowhere on the page; then
 * it shows in the plan, at the end of the line under the heading and in the FAQ. This section
 * asks on its own: an email sent for an industry's price does not open it.
 */
export default function CpaFirms() {
  const { needs, accounts, result, services, steps } = cpaFirms;
  const [needKey, setNeedKey] = useState(needs[0].key);
  // The number of client accounts, and the box's text while it is being typed in.
  const [count, setCount] = useState(accounts.start);
  const [countText, setCountText] = useState(String(accounts.start));
  const lastNote = useRef('');
  const unlocked = usePricesUnlocked('cpa');
  const [priceOpen, setPriceOpen] = useState(false);
  const priceRef = useRef(null);
  const closePrice = useCallback(() => {
    setPriceOpen(false);
    // Once the rate shows, the button that opened the popup is gone: the rate takes the focus
    if (pricesUnlocked('cpa')) priceRef.current?.focus({ preventScroll: true });
  }, []);
  const need = needs.find((n) => n.key === needKey);
  const plan = result.plan.replace('{Need}', need.label).replace('{Client accounts}', count);
  // "1 clients" reads as a mistake, so one account reads "1 client".
  const planText = count === 1 ? plan.replace(/clients$/, 'client') : plan;

  const clamp = (n) => Math.min(accounts.max, Math.max(accounts.min, n));
  const setAccounts = (n) => {
    const next = clamp(n);
    setCount(next);
    setCountText(String(next));
  };
  const onCountType = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, String(accounts.max).length);
    setCountText(digits);
    if (digits) setCount(clamp(Number(digits)));
  };
  const onCountKey = (e) => {
    const step = { ArrowUp: 1, ArrowDown: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setAccounts(count + step);
  };

  // Open the estimate form with the chosen plan in "Your requirement" (unless the visitor has
  // already written something of their own there) and the firm service chosen.
  const openForm = (e, action) => {
    e.preventDefault();
    const form = document.querySelector('.estimate-form');
    if (form) {
      const { serviceInterest, requirement } = form.elements;
      if (FIRM_SERVICE && serviceInterest && !serviceInterest.value) fillField(serviceInterest, FIRM_SERVICE);
      const note = `${action}\n${result.label} ${planText}`;
      if (requirement && (!requirement.value.trim() || requirement.value === lastNote.current)) {
        fillField(requirement, note);
        lastNote.current = note;
      }
    }
    scrollToTarget('#estimate');
  };

  return (
    <section className="sheet cpa" id="cpa-firms">
      <div className="container">
        <SectionHeading
          eyebrow={cpaFirms.eyebrow}
          title={cpaFirms.title}
          // "$12 per hour." ends the line only once the rate has been opened
          text={unlocked ? `${cpaFirms.subheadline} ${result.price} ${result.unit}` : cpaFirms.subheadline}
          align="left"
        />

        <Reveal className="cpa-board" y={32}>
          <div className="cpa-choices">
            <Question text={cpaFirms.needQuestion}>
              <div className="cpa-tiles">
                {needs.map((option) => {
                  const Icon = NEED_ICONS[option.key] ?? Layers;
                  const isActive = option.key === needKey;
                  return (
                    <label key={option.key} className={`cpa-tile${isActive ? ' is-active' : ''}`}>
                      <input
                        type="radio"
                        className="sr-only"
                        name="cpa-need"
                        value={option.key}
                        checked={isActive}
                        onChange={() => setNeedKey(option.key)}
                      />
                      <span className="cpa-tile__icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={1.8} />
                      </span>
                      <span className="cpa-tile__label">{option.label}</span>
                      <span className="cpa-tile__tick" aria-hidden="true">
                        <Check size={12} strokeWidth={3.2} />
                      </span>
                    </label>
                  );
                })}
              </div>
            </Question>

            <div className="cpa-question">
              <label className="cpa-question__text" htmlFor="cpa-accounts">
                {accounts.label}
              </label>
              <div className="cpa-count">
                <button
                  type="button"
                  className="cpa-count__btn"
                  onClick={() => setAccounts(count - 1)}
                  disabled={count <= accounts.min}
                  aria-label={`${accounts.label} −1`}
                >
                  <Minus size={18} strokeWidth={2.2} />
                </button>
                <input
                  id="cpa-accounts"
                  className="cpa-count__input"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={countText}
                  onChange={onCountType}
                  onKeyDown={onCountKey}
                  onBlur={() => setCountText(String(count))}
                />
                <button
                  type="button"
                  className="cpa-count__btn"
                  onClick={() => setAccounts(count + 1)}
                  disabled={count >= accounts.max}
                  aria-label={`${accounts.label} +1`}
                >
                  <Plus size={18} strokeWidth={2.2} />
                </button>
              </div>
            </div>
          </div>

          <div className="cpa-result">
            <h3 className="cpa-result__title" aria-live="polite">
              <span className="cpa-result__label">{result.label}</span>{' '}
              <AnimatePresence mode="wait" initial={false}>
                {/* A new need slides in; the number changes in place as it is typed or stepped */}
                <motion.span
                  key={needKey}
                  className="cpa-result__plan"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  {planText}
                </motion.span>
              </AnimatePresence>
            </h3>

            {/* The rate, once the visitor has sent their email; until then the button that
                asks for it */}
            <div className="cpa-result__price" ref={priceRef} tabIndex={-1}>
              <AnimatePresence mode="wait" initial={false}>
                {unlocked ? (
                  <motion.div key="rate" {...SWAP_MOTION}>
                    <p className="cpa-result__rate">
                      <strong>{result.price}</strong> <span>{result.unit}</span>
                    </p>
                    <p className="cpa-result__rate-text">{result.priceText}</p>
                  </motion.div>
                ) : (
                  <motion.div key="ask" {...SWAP_MOTION}>
                    <button
                      type="button"
                      className="btn btn--secondary btn--block"
                      onClick={() => setPriceOpen(true)}
                    >
                      <BtnLabel>{result.priceButton}</BtnLabel>
                      <BtnArrow />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <p className="cpa-result__line">
              <ShieldCheck size={18} strokeWidth={1.8} aria-hidden="true" />
              <span>{result.line}</span>
            </p>

            <div className="cpa-result__actions">
              <a
                href="#estimate"
                className="btn btn--primary btn--block"
                onClick={(e) => openForm(e, result.buttons.estimate)}
              >
                <BtnLabel>{result.buttons.estimate}</BtnLabel>
                <BtnArrow />
              </a>
              <a href={`tel:${US_OFFICE.tel}`} className="cpa-talk">
                <span className="cpa-talk__icon" aria-hidden="true">
                  <Phone size={16} strokeWidth={1.9} />
                </span>
                <span className="cpa-talk__label">{result.buttons.talk}</span>
              </a>
            </div>
          </div>
        </Reveal>

        <div className="cpa-more">
          <Reveal className="cpa-panel" y={28}>
            <h3 className="cpa-panel__title">{services.title}</h3>
            <ul className="cpa-list">
              {services.items.map((item) => (
                <li key={item} className="cpa-list__item">
                  <span className="cpa-list__check" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="cpa-panel" y={28} delay={0.08}>
            <h3 className="cpa-panel__title">{steps.title}</h3>
            {/* In order, top to bottom, with plain markers: no step numbers */}
            <ol className="cpa-steps">
              {steps.items.map((step) => (
                <li key={step} className="cpa-step">
                  <span className="cpa-step__node" aria-hidden="true" />
                  <p className="cpa-step__text">{step}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {priceOpen && (
          <PriceGate
            section="cpa"
            topic={`${result.priceTitle}: ${planText}`}
            title={result.priceTitle}
            icon={NEED_ICONS[needKey] ?? Layers}
            price={{
              label: result.label,
              plan: planText,
              amount: result.price,
              unit: result.unit,
              summary: result.priceText,
            }}
            onClose={closePrice}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
