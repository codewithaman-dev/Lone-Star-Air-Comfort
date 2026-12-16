import { lazy, Suspense, useEffect } from 'react';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import Footer from './components/layout/Footer';
import './App.css';

const loadMidSections = () => import('./components/MidSections');
const loadLowerSections = () => import('./components/LowerSections');
const MidSections = lazy(loadMidSections);
const LowerSections = lazy(loadLowerSections);

export default function App() {
  useEffect(() => {
    const t1 = setTimeout(loadMidSections, 20);
    const t2 = setTimeout(loadLowerSections, 140);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="app-shell">
      <Header />

      <main>
        <Hero />
        <Suspense
          fallback={
            <div aria-hidden="true">
              <div id="about" style={{ minHeight: '500px' }} />
              <div id="services" style={{ minHeight: '460px' }} />
              <div id="how-it-works" style={{ minHeight: '420px' }} />
            </div>
          }
        >
          <MidSections />
        </Suspense>
        <Suspense
          fallback={
            <div aria-hidden="true">
              <div id="why-choose-us" style={{ minHeight: '420px' }} />
              <div id="areas" style={{ minHeight: '420px' }} />
              <div id="faq" style={{ minHeight: '420px' }} />
              <div id="quote" style={{ minHeight: '520px' }} />
            </div>
          }
        >
          <LowerSections />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
