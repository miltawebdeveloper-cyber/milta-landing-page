import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { getLenis, useLenis } from './lib/lenis';
import ScrollProgress from './components/ScrollProgress';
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

export default function App() {
  useLenis(false);

  // The page starts at the top.
  useEffect(() => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      {/* No loading screen: the header and hero play their entrance as soon as the page opens. */}
      <Navbar ready />

      {/* The thank-you page (components/ThankYou) is not shown: a sent form gets a small
          pop-up instead (components/Closing/SentPopup.jsx). */}
      <main>
        <Hero ready />
        <VideoSection />
        <ProblemSolution />
        <Services />
        <HowItWorks />
        <Pricing />
        <WhyUs />
        <Faq />
        <Closing />
      </main>

      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
