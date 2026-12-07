import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { getLenis, useLenis } from './lib/lenis';
import { useRoute } from './lib/route';
import Preloader from './components/Preloader/Preloader';
import ScrollProgress from './components/ScrollProgress';
import Cursor from './components/Cursor/Cursor';
import BackToTop from './components/BackToTop/BackToTop';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import VideoSection from './components/VideoSection/VideoSection';
import ProblemSolution from './components/ProblemSolution/ProblemSolution';
import Services from './components/Services/Services';
import HowItWorks from './components/HowItWorks/HowItWorks';
import Pricing from './components/Pricing/Pricing';
import WhyUs from './components/WhyUs/WhyUs';
import Faq from './components/Faq/Faq';
import Closing from './components/Closing/Closing';
import Footer from './components/Footer/Footer';
import ThankYou from './components/ThankYou/ThankYou';

export default function App() {
  const [loading, setLoading] = useState(true);
  const handleLoaded = useCallback(() => setLoading(false), []);
  const route = useRoute();
  useLenis(loading);

  // Each page starts at the top.
  useEffect(() => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [route]);

  const ready = !loading;

  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <AnimatePresence>{loading && <Preloader key="preloader" onDone={handleLoaded} />}</AnimatePresence>
      <ScrollProgress />
      <Navbar ready={ready} minimal={route === 'thank-you'} />

      {route === 'thank-you' ? (
        <ThankYou ready={ready} />
      ) : (
        <main>
          <Hero ready={ready} />
          <VideoSection />
          <ProblemSolution />
          <Services />
          <HowItWorks />
          <Pricing />
          <WhyUs />
          <Faq />
          <Closing />
        </main>
      )}

      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
