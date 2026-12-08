import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import BtnArrow from '../ui/BtnArrow';
import BtnLabel from '../ui/BtnLabel';
import { footer, nav } from '../../data/content';
import { goHome } from '../../lib/route';
import './Legal.css';

const EASE = [0.22, 1, 0.36, 1];

/** A paragraph's text, with the email address turned into a mail link. */
function withEmail(text) {
  return text.split(footer.email).flatMap((part, i) =>
    i === 0
      ? [part]
      : [
          <a key={i} className="legal__link" href={`mailto:${footer.email}`}>
            {footer.email}
          </a>,
          part,
        ],
  );
}

/**
 * A legal page (Terms of Service or Privacy Policy) in one narrow, easy-to-read column:
 * the title and opening text, the sections, then the closing lines on a pale-green panel
 * with the estimate button. The text comes from `legal` in content.js.
 */
export default function LegalPage({ doc }) {
  const backHome = (e, target) => {
    e.preventDefault();
    goHome(target);
  };

  return (
    <article className="legal">
      <motion.header
        className="legal__head"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <a className="legal__back" href="./" onClick={(e) => backHome(e)}>
          <span className="legal__back-icon" aria-hidden="true">
            <ArrowLeft size={17} strokeWidth={2} />
          </span>
          Back to home
        </a>
        <h1 className="legal__title">{doc.title}</h1>
        {doc.lead && <p className="legal__lead">{doc.lead}</p>}
        {doc.intro.map((p) => (
          <p key={p} className="legal__intro">
            {p}
          </p>
        ))}
      </motion.header>

      <div className="legal__body">
        {doc.sections.map((section) => (
          <section key={section.heading} className="legal__section">
            <h2 className="legal__heading">{section.heading}</h2>
            {section.text?.map((p) => (
              <p key={p} className="legal__text">
                {withEmail(p)}
              </p>
            ))}
            {section.list && (
              <ul className="legal__list">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.items && (
              <dl className="legal__items">
                {section.items.map((item) => (
                  <div key={item.title} className="legal__item">
                    <dt>{item.title}</dt>
                    <dd>{item.text}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        ))}
      </div>

      <aside className="legal__closing">
        {doc.closing.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <a href="#estimate" className="btn btn--primary legal__cta" onClick={(e) => backHome(e, '#estimate')}>
          <BtnLabel>{nav.cta}</BtnLabel>
          <BtnArrow />
        </a>
      </aside>
    </article>
  );
}
