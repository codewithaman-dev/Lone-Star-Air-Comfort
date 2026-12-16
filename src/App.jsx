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
  return (
    <div className="app-shell">
      <Header />

      <main>
        <Hero />
        <AboutDallas />
        <Services />
        <HowItWorks />
        <WhyChooseUs />
        <AreasWeServe />
        <FaqSection />
        <QuoteSection />
      </main>

      <Footer />
    </div>
  );
}
