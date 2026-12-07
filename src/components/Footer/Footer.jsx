import Logo from '../ui/Logo';
import { footer } from '../../data/content';
import './Footer.css';

/** 11. Footer */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo height={48} />
        <a href={footer.privacy.href} className="footer__link">
          {footer.privacy.label}
        </a>
      </div>
    </footer>
  );
}
