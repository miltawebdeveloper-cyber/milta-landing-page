import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import BtnArrow from '../ui/BtnArrow';
import BtnLabel from '../ui/BtnLabel';
import Logo from '../ui/Logo';
import Ticker from '../Ticker/Ticker';
import { nav } from '../../data/content';
import { getLenis, scrollToTarget } from '../../lib/lenis';
import { goHome } from '../../lib/route';
import './Navbar.css';

const EASE = [0.22, 1, 0.36, 1];

/**
 * The header. `minimal` shows just the logo (the thank-you page). `away` is for a page
 * without the landing page's sections (the legal pages): the full header shows, and each
 * link opens the landing page at its section.
 */
export default function Navbar({ ready, minimal = false, away = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 480);
  });

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 1080 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Scroll-spy: the link whose section spans the middle of the viewport is marked active.
  useEffect(() => {
    if (minimal || away) {
      setActive(null);
      return undefined;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight * 0.5;
      const hit = nav.links.find((l) => {
        const r = document.querySelector(l.href)?.getBoundingClientRect();
        return r && r.top <= mid && r.bottom > mid;
      });
      setActive(hit ? hit.href : null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [minimal, away]);

  const go = (e, href) => {
    e.preventDefault();
    if (open) {
      // Unlock scrolling right away so the smooth scroll isn't ignored while the menu closes.
      document.documentElement.classList.remove('menu-open');
      getLenis()?.start();
      setOpen(false);
    }
    // Away from the landing page, open it at the section; on it, glide there.
    if (away) goHome(href);
    else scrollToTarget(href);
  };

  return (
    <>
      {/* The running savings line: a sticky bar that stays at the very top of the screen.
          The header bar sits just below it and hides on scroll down, returning on scroll up. */}
      <Ticker />

      <motion.header
        className={`nav${scrolled ? ' nav--scrolled' : ''}${open ? ' nav--open' : ''}`}
        initial={{ y: -150, opacity: 0 }}
        animate={ready ? { y: hidden && !open ? -150 : 0, opacity: 1 } : { y: -150, opacity: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: ready && !scrolled ? 0.5 : 0 }}
      >
        <div className="container nav__inner">
          <a
            href="#top"
            className="nav__logo"
            onClick={(e) => {
              if (!minimal && !away) return go(e, '#top');
              e.preventDefault();
              goHome();
            }}
            aria-label="Milta home"
          >
            <Logo height={42} />
          </a>

          {!minimal && (
            <>
              <nav className="nav__links" aria-label="Main">
                {nav.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`nav__link${active === link.href ? ' is-active' : ''}`}
                    aria-current={active === link.href ? 'location' : undefined}
                    onClick={(e) => go(e, link.href)}
                  >
                    <span className="nav__link-text">{link.label}</span>
                    {active === link.href && (
                      <motion.span
                        layoutId="nav-active"
                        className="nav__active"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                ))}
              </nav>

              <div className="nav__actions">
                <a href="#estimate" className="btn btn--primary btn--sm" onClick={(e) => go(e, '#estimate')}>
                  <BtnLabel>{nav.cta}</BtnLabel>
                  <BtnArrow size={16} />
                </a>
              </div>

              <button
                className="nav__burger"
                onClick={() => setOpen((o) => !o)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <span />
                <span />
              </button>
            </>
          )}
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            // Smooth scrolling is paused while the menu is open; this lets the menu itself
            // scroll natively on short screens (a phone held sideways).
            data-lenis-prevent=""
            initial={{ clipPath: 'inset(0 0 100% 0 round 0 0 32px 32px)' }}
            animate={{ clipPath: 'inset(0 0 0% 0 round 0 0 0px 0px)' }}
            exit={{ clipPath: 'inset(0 0 100% 0 round 0 0 32px 32px)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="mobile-menu__links" aria-label="Mobile">
              {nav.links.map((link, i) => (
                <div className="mobile-menu__mask" key={link.href}>
                  <motion.a
                    href={link.href}
                    className={active === link.href ? 'is-active' : undefined}
                    aria-current={active === link.href ? 'location' : undefined}
                    onClick={(e) => go(e, link.href)}
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: EASE }}
                  >
                    {link.label}
                  </motion.a>
                </div>
              ))}
            </nav>
            <motion.div
              className="mobile-menu__footer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <a href="#estimate" className="btn btn--primary btn--block" onClick={(e) => go(e, '#estimate')}>
                <BtnLabel>{nav.cta}</BtnLabel>
                <BtnArrow />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
