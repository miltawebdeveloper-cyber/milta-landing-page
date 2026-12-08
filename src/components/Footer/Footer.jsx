import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from '../ui/Logo';
import { footer, legal } from '../../data/content';
import './Footer.css';

/* Brand marks for the social links: Material Design icons (MIT), the same ones the main
   website's footer uses. Keyed by the link's label in content.js. */
const SOCIAL_ICONS = {
  LinkedIn:
    'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z',
  Facebook:
    'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2m13 2h-2.5A3.5 3.5 0 0 0 12 8.5V11h-2v3h2v7h3v-7h3v-3h-3V9a1 1 0 0 1 1-1h2V5z',
  Instagram:
    'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z',
  YouTube:
    'M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z',
};

/**
 * 11. Footer: the logo with a line about Milta, the India and USA offices, then the email
 * address and social links; below, the links to the Terms of Service and Privacy Policy.
 * Details in `footer` and `legal` in content.js. `currentHash` marks the legal page open.
 */
export default function Footer({ currentHash }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo height={56} className="footer__logo" />
          <p className="footer__about">{footer.about}</p>
        </div>

        {footer.offices.map((office) => (
          <address key={office.label} className="footer__block">
            <p className="footer__row">
              <MapPin size={17} aria-hidden="true" />
              <span>
                <span className="footer__label">{office.label}</span> {office.address[0]}
                <br />
                {office.address[1]}
              </span>
            </p>
            <p className="footer__row">
              <Phone size={17} aria-hidden="true" />
              <a className="footer__link" href={`tel:${office.tel}`}>
                {office.phone}
              </a>
            </p>
          </address>
        ))}

        <address className="footer__block">
          <p className="footer__row">
            <Mail size={17} aria-hidden="true" />
            <a className="footer__link" href={`mailto:${footer.email}`}>
              {footer.email}
            </a>
          </p>
          <ul className="footer__socials">
            {footer.socials.map(({ label, href }) => (
              <li key={label}>
                <a className="footer__social" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={SOCIAL_ICONS[label]} fill="currentColor" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </address>
      </div>

      <nav className="container footer__bottom" aria-label="Legal">
        <ul className="footer__legal">
          {Object.values(legal).map((doc) => (
            <li key={doc.hash}>
              <a
                className="footer__link footer__legal-link"
                href={doc.hash}
                aria-current={doc.hash === currentHash ? 'page' : undefined}
              >
                {doc.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
