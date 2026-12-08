import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { getLenis, useLenis } from './lib/lenis';
import { takePendingTarget, useRoute } from './lib/route';
import { legal } from './data/content';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop/BackToTop';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import VideoSection from './components/VideoSection/VideoSection';
import ProblemSolution from './components/ProblemSolution/ProblemSolution';
import Services from './components/Services/Services';
import HowItWorks from './components/HowItWorks/HowItWorks';
import IndustryPricing from './components/IndustryPricing/IndustryPricing';
import CpaFirms from './components/CpaFirms/CpaFirms';
import Pricing from './components/Pricing/Pricing';
import WhyUs from './components/WhyUs/WhyUs';
import Faq from './components/Faq/Faq';
import Closing from './components/Closing/Closing';
import Footer from './components/Footer/Footer';
import LegalPage from './components/Legal/LegalPage';
import ThankYou from './components/ThankYou/ThankYou';

/* The landing page's browser-tab title, as set in index.html */
const HOME_TITLE = document.title;

export default function App() {
  useLenis(false);
  const route = useRoute();
  // The Terms of Service or Privacy Policy, when the address is one of theirs.
  const doc = legal[route];
  // The Thank-You Page, opened once the estimate form is sent.
  const thanks = route === 'thank-you';

  // Each page opens at the top, or at the section asked for when coming back from a legal
  // page (e.g. the estimate form). The tab title follows the page.
  useEffect(() => {
    if (doc) document.title = `${doc.title} — Milta Accounting Services`;
    else if (thanks) document.title = 'Thank You — Milta Accounting Services';
    else document.title = HOME_TITLE;
    const lenis = getLenis();
    lenis?.resize(); // the page height just changed
    const target = takePendingTarget();
    const el = target ? document.querySelector(target) : null;
    if (lenis) lenis.scrollTo(el ?? 0, { immediate: true, force: true });
    else if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [route]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      {/* No loading screen: the header and hero play their entrance as soon as the page opens. */}
      {/* On a legal page and the thank-you page the header shows just the logo, which
          leads back home. */}
      <Navbar ready minimal={Boolean(doc) || thanks} />

      {doc ? (
        <main>
          <LegalPage key={route} doc={doc} />
        </main>
      ) : thanks ? (
        <main>
          <ThankYou />
        </main>
      ) : (
        <main>
          <Hero ready />
          <Stats />
          <VideoSection />
          <ProblemSolution />
          <Services />
          <HowItWorks />
          <IndustryPricing />
          <CpaFirms />
          <Pricing />
          <WhyUs />
          <Faq />
          <Closing />
        </main>
      )}

      <Footer currentHash={doc?.hash} />
      <BackToTop />
    </MotionConfig>
  );
}
