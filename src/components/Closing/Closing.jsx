import { useState } from 'react';
import { LoaderCircle } from 'lucide-react';
import AnimatedHeading from '../ui/AnimatedHeading';
import Reveal from '../ui/Reveal';
import BtnArrow from '../ui/BtnArrow';
import VideoFrame from '../ui/VideoFrame';
import { closing } from '../../data/content';
import { submitEstimate } from '../../lib/submitEstimate';
import { goToThankYou } from '../../lib/route';
import './Closing.css';

function Field({ id, label, textarea = false, wide = false, ...props }) {
  const Control = textarea ? 'textarea' : 'input';
  return (
    <div className={`field${wide ? ' field--wide' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <Control id={id} {...props} />
    </div>
  );
}

/**
 * 10. Closing Section + Form: the headline centred over one wide form card, with the
 * business overview video below it once one is added.
 */
export default function Closing() {
  const [sending, setSending] = useState(false);
  const { fields } = closing;
  // The video panel stays hidden until a video is added (closing.video.src in content.js).
  const hasVideo = Boolean(closing.video.src);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    try {
      await submitEstimate(Object.fromEntries(new FormData(form)));
      form.reset();
      goToThankYou();
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="closing-wrap" id="estimate">
      <div className="closing">
        {['l', 'r'].map((side) => (
          <div key={side} className={`closing__rings closing__rings--${side}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        ))}

        <div className="container closing__inner">
          <AnimatedHeading className="closing__title" text={closing.title} />

          <Reveal className="closing__form" delay={0.15}>
            <form className="estimate-form" onSubmit={onSubmit}>
              <Field id="est-name" name="name" label={fields.name} autoComplete="name" required />
              <Field id="est-email" name="email" type="email" label={fields.email} autoComplete="email" required />
              <Field id="est-phone" name="phone" type="tel" label={fields.phone} autoComplete="tel" />
              <Field id="est-need" name="need" label={fields.need} textarea wide rows={3} required />
              <div className="estimate-form__actions">
                <button type="submit" className="btn btn--primary estimate-form__submit" disabled={sending}>
                  {closing.button}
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
