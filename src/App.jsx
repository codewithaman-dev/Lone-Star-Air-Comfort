import { startTransition, useEffect, useState } from 'react';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import AboutDallas from './components/sections/AboutDallas';
import Services from './components/sections/Services';
import HowItWorks from './components/sections/HowItWorks';
import WhyChooseUs from './components/sections/WhyChooseUs';
import AreasWeServe from './components/sections/AreasWeServe';
import FaqSection from './components/sections/FaqSection';
import QuoteSection from './components/sections/QuoteSection';
import Footer from './components/layout/Footer';
import './App.css';

export default function App() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      startTransition(() => setStage(1));
      raf2 = requestAnimationFrame(() => {
        startTransition(() => setStage(2));
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  return (
    <div className="app-shell">
      <Header />

      <main>
        <Hero />

        {stage >= 1 ? (
          <>
            <AboutDallas />
            <Services />
            <HowItWorks />
          </>
        ) : (
          <div aria-hidden="true">
            <div id="about" style={{ minHeight: '500px' }} />
            <div id="services" style={{ minHeight: '460px' }} />
            <div id="how-it-works" style={{ minHeight: '420px' }} />
          </div>
        )}

        {stage >= 2 ? (
          <>
            <WhyChooseUs />
            <AreasWeServe />
            <FaqSection />
            <QuoteSection />
          </>
        ) : (
          <div aria-hidden="true">
            <div id="why-choose-us" style={{ minHeight: '420px' }} />
            <div id="areas" style={{ minHeight: '420px' }} />
            <div id="faq" style={{ minHeight: '420px' }} />
            <div id="quote" style={{ minHeight: '520px' }} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
