import { useCallback, useRef, useState } from 'react';
import { AlertCircle, ChevronDown, LoaderCircle } from 'lucide-react';
import AnimatedHeading from '../ui/AnimatedHeading';
import Reveal from '../ui/Reveal';
import BtnArrow from '../ui/BtnArrow';
import BtnLabel from '../ui/BtnLabel';
import VideoFrame from '../ui/VideoFrame';
import { closing } from '../../data/content';
import { digitsOnly, submitEstimate, validateEstimate } from '../../lib/submitEstimate';
import SentPopup from './SentPopup';
import './Closing.css';

/** The order the fields appear in: the first one with a problem gets the focus. */
const FIELD_ORDER = [
  'firstName',
  'lastName',
  'companyName',
  'contactNumber',
  'email',
  'howDidYouFind',
  'serviceInterest',
  'requirement',
];

/** One labelled field: an input, a textarea or a select, with its error message below. */
function Field({ name, label, required = false, error, as = 'input', options, placeholder, ...props }) {
  const id = `est-${name}`;
  const errorId = `${id}-error`;
  const control = {
    id,
    name,
    'aria-required': required || undefined,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    ...props,
  };

  return (
    <div className={`field field--${name}${error ? ' field--error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {required && (
          <span className="field__req" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {as === 'select' ? (
        <div className="field__select">
          <select {...control} defaultValue="">
            <option value="">{placeholder}</option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown className="field__chevron" size={18} strokeWidth={2} aria-hidden="true" />
        </div>
      ) : as === 'textarea' ? (
        <textarea {...control} />
      ) : (
        <input {...control} />
      )}
      {error && (
        <p className="field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * 10. Closing Section + Form: the headline centred over one wide form card, with the
 * business overview video below it once one is added. The form is sent through Brevo
 * (src/lib/submitEstimate.js and server/server.js); once sent, a small pop-up says thank you.
 */
export default function Closing() {
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState('');
  const [sent, setSent] = useState(false);
  const submitRef = useRef(null);
  const { fields } = closing;
  // The video panel stays hidden until a video is added (closing.video.src in content.js).
  const hasVideo = Boolean(closing.video.src);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const found = validateEstimate(values);
    setErrors(found);
    setFailure('');

    const firstProblem = FIELD_ORDER.find((name) => found[name]);
    if (firstProblem) {
      form.elements[firstProblem].focus();
      return;
    }

    setSending(true);
    try {
      await submitEstimate(values);
      form.reset();
      setSent(true);
    } catch (err) {
      setFailure(err.message);
    } finally {
      setSending(false);
    }
  };

  // Closing the pop-up puts the keyboard focus back on the button.
  const closeSent = useCallback(() => {
    setSent(false);
    submitRef.current?.focus();
  }, []);

  // Contact number keeps digits only; a field's message clears as soon as it is edited.
  const onChange = (e) => {
    const { name } = e.target;
    if (name === 'contactNumber') e.target.value = digitsOnly(e.target.value);
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  return (
    <section className="closing-wrap" id="estimate">
      <div className="closing">
        <div className="container closing__inner">
          <AnimatedHeading className="closing__title" text={closing.title} />

          <Reveal className="closing__form" delay={0.15}>
            <form className="estimate-form" onSubmit={onSubmit} onChange={onChange} noValidate>
              <Field name="firstName" label={fields.firstName} required error={errors.firstName} autoComplete="given-name" />
              <Field name="lastName" label={fields.lastName} error={errors.lastName} autoComplete="family-name" />
              <Field
                name="companyName"
                label={fields.companyName}
                required
                error={errors.companyName}
                autoComplete="organization"
              />
              <Field
                name="contactNumber"
                label={fields.contactNumber}
                required
                error={errors.contactNumber}
                type="tel"
                inputMode="numeric"
                maxLength={15}
                autoComplete="tel"
              />
              <Field name="email" label={fields.email} required error={errors.email} type="email" autoComplete="email" />
              <Field
                name="howDidYouFind"
                as="select"
                label={fields.howDidYouFind}
                required
                error={errors.howDidYouFind}
                placeholder={closing.choose}
                options={closing.foundOptions}
              />
              <Field
                name="serviceInterest"
                as="select"
                label={fields.serviceInterest}
                required
                error={errors.serviceInterest}
                placeholder={closing.choose}
                options={closing.serviceOptions}
              />
              <Field name="requirement" as="textarea" label={fields.requirement} required error={errors.requirement} rows={3} />

              {/* Spam trap: hidden from people and screen readers. A bot that fills it is
                  told "sent", and nothing is emailed. */}
              <div className="estimate-form__trap" aria-hidden="true">
                <label htmlFor="est-website">Website</label>
                <input id="est-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="estimate-form__actions">
                {failure && (
                  <p className="estimate-form__failure" role="alert">
                    <AlertCircle size={18} strokeWidth={2} aria-hidden="true" />
                    {failure}
                  </p>
                )}
                <button ref={submitRef} type="submit" className="btn btn--primary estimate-form__submit" disabled={sending}>
                  <BtnLabel>{closing.button}</BtnLabel>
                  {sending ? (
                    <span className="btn__icon" aria-hidden="true">
                      <LoaderCircle size={18} className="spin" />
                    </span>
                  ) : (
                    <BtnArrow />
                  )}
                </button>
              </div>
            </form>
          </Reveal>

          <SentPopup open={sent} onClose={closeSent} />

          {hasVideo && (
            <Reveal className="closing__video" delay={0.2}>
              <VideoFrame variant="panel" src={closing.video.src} poster={closing.video.poster} />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
