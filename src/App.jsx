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
  const [renderBelowFold, setRenderBelowFold] = useState(false);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      startTransition(() => {
        setRenderBelowFold(true);
      });
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="app-shell">
      <Header />

      <main>
        <Hero />
        {renderBelowFold ? (
          <>
            <AboutDallas />
            <Services />
            <HowItWorks />
            <WhyChooseUs />
            <AreasWeServe />
            <FaqSection />
            <QuoteSection />
          </>
        ) : (
          <div aria-hidden="true">
            <div id="about" style={{ minHeight: '500px' }} />
            <div id="services" style={{ minHeight: '460px' }} />
            <div id="how-it-works" style={{ minHeight: '420px' }} />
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
