import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, LoaderCircle, X } from 'lucide-react';
import BtnArrow from '../ui/BtnArrow';
import BtnLabel from '../ui/BtnLabel';
import { priceForm } from '../../data/content';
import { submitPriceRequest, validateEmail } from '../../lib/submitEstimate';
import { pricesUnlocked, unlockPrices } from '../../lib/priceUnlock';
import './PriceGate.css';

const EASE = [0.22, 1, 0.36, 1];

const STEP_MOTION = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.28, ease: EASE },
};

/**
 * The popup's first step: the savings tag, the heading and short text, then the visitor's
 * business email address. It is checked here, then sent to the Milta team with what the
 * visitor was looking at (`topic`, src/lib/submitEstimate.js); `onSent` runs once it is
 * delivered. If sending fails the visitor stays here, sees why and can try again.
 */
function PriceRequestForm({ topic, emailRef, onSent }) {
  const [error, setError] = useState('');
  const [failure, setFailure] = useState('');
  const [sending, setSending] = useState(false);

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
      await submitPriceRequest({ email, industry: topic, website: form.elements.website.value });
      onSent();
    } catch (err) {
      setFailure(err.message);
      setSending(false);
    }
  };

  return (
    <motion.form className="price-gate" onSubmit={onSubmit} noValidate {...STEP_MOTION}>
      <div className="price-gate__intro">
        <span className="price-gate__tag">{priceForm.tag}</span>
        <h3 className="price-gate__title" id="price-gate-title">
          {priceForm.title}
        </h3>
        <p className="price-gate__text">{priceForm.text}</p>
      </div>

      <p className="price-gate__prompt" id="price-gate-prompt">
        {priceForm.prompt}
      </p>

      {/* The estimate form's field style (Closing.css): an underlined field that turns red
          and says why when it needs fixing */}
      <div className={`field${error ? ' field--error' : ''}`}>
        <label htmlFor="price-gate-email">
          {priceForm.label}
          <span className="field__req" aria-hidden="true">
            *
          </span>
        </label>
        <input
          ref={emailRef}
          id="price-gate-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={priceForm.placeholder}
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={`${error ? 'price-gate-email-error ' : ''}price-gate-prompt price-gate-hint`}
          onChange={() => error && setError('')}
        />
        {error && (
          <p className="field__error" id="price-gate-email-error">
            {error}
          </p>
        )}
        <p className="price-gate__hint" id="price-gate-hint">
          {priceForm.hint}
        </p>
      </div>

      {/* Spam trap: hidden from people and screen readers. A bot that fills it is told
          "sent", and nothing is emailed. */}
      <div className="price-gate__trap" aria-hidden="true">
        <label htmlFor="price-gate-website">Website</label>
        <input id="price-gate-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {failure && (
        <p className="price-gate__failure" role="alert">
          <AlertCircle size={18} strokeWidth={2} aria-hidden="true" />
          {failure}
        </p>
      )}

      <button type="submit" className="btn btn--primary btn--block price-gate__submit" disabled={sending}>
        <BtnLabel>{priceForm.button}</BtnLabel>
        {sending ? (
          <span className="btn__icon" aria-hidden="true">
            <LoaderCircle size={18} className="spin" />
          </span>
        ) : (
          <BtnArrow />
        )}
      </button>

      <p className="price-gate__note">{priceForm.note}</p>
    </motion.form>
  );
}

/**
 * The price structure popup, shared by Your Industry. Your Fixed Price. and For CPA and
 * Accounting Firms. It asks for the visitor's email first; once that has been sent it shows
 * the price. Each section asks once a visit, on its own (src/lib/priceUnlock.js): after
 * that its popup opens straight on the price.
 *
 * - section: 'industry' or 'cpa', whose price this is
 * - topic: what the visitor was looking at, sent with the email ("Healthcare", or the firm's
 *   partner plan)
 * - title, icon: shown above the price
 * - price: { label, plan?, amount, unit?, summary }
 *
 * Put it in <AnimatePresence> and render it while it is open. It is drawn over the whole
 * page (in <body>), so no section's layout can clip or move it.
 */
export default function PriceGate({ section, topic, title, icon: Icon, price, onClose }) {
  const closeBtnRef = useRef(null);
  const emailRef = useRef(null);
  const showPriceFocus = useRef(false);
  const [sent, setSent] = useState(() => pricesUnlocked(section));

  // On opening: the email field when it is asked for, otherwise the close button. On
  // closing: back to the button that opened it, if it is still there.
  useEffect(() => {
    const opener = document.activeElement;
    (pricesUnlocked(section) ? closeBtnRef : emailRef).current?.focus();
    return () => {
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const onSent = () => {
    showPriceFocus.current = true;
    setSent(true);
    unlockPrices(section);
  };

  // When the price replaces the form, it takes the focus so screen readers announce it.
  const focusPrice = (el) => {
    if (el && showPriceFocus.current) {
      showPriceFocus.current = false;
      el.focus({ preventScroll: true });
    }
  };

  return createPortal(
    <motion.div
      className="price-modal__backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="price-modal"
        // On a short screen the popup scrolls on its own, not the page behind it
        data-lenis-prevent=""
        role="dialog"
        aria-modal="true"
        aria-labelledby={sent ? 'price-modal-title' : 'price-gate-title'}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* In the top-right corner for both steps */}
        <button
          ref={closeBtnRef}
          type="button"
          className="price-modal__close"
          onClick={onClose}
          aria-label="Close price structure popup"
        >
          <X size={18} strokeWidth={2} />
        </button>

        <AnimatePresence mode="wait" initial={false}>
          {sent ? (
            // The price: what it is for, then the price box. It takes the focus when it
            // replaces the form, so screen readers announce it.
            <motion.div key="price" className="price-modal__result" ref={focusPrice} tabIndex={-1} {...STEP_MOTION}>
              <div className="price-modal__head">
                {Icon && (
                  <span className="price-modal__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                )}
                <h3 className="price-modal__title" id="price-modal-title">
                  {title}
                </h3>
              </div>
              <div className="price-modal__price-box">
                <span className="price-modal__label">{price.label}</span>
                {price.plan && <p className="price-modal__plan">{price.plan}</p>}
                <p className="price-modal__figure">
                  <strong>{price.amount}</strong>
                  {price.unit && <span>{price.unit}</span>}
                </p>
                <p className="price-modal__summary">{price.summary}</p>
              </div>
            </motion.div>
          ) : (
            <PriceRequestForm key="form" topic={topic} emailRef={emailRef} onSent={onSent} />
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>,
    document.body,
  );
}
