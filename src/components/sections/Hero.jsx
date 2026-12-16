import { ArrowRight, CheckCircle2, Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { scrollToSection } from '../../utils/scrollToSection';
import Button from '../ui/Button';
import './Hero.css';

const HIGHLIGHT_ICONS = [Clock, ShieldCheck, CheckCircle2];

export default function Hero() {
  const { hero, phone } = SITE_CONFIG;

  const handleQuoteScroll = (event) => {
    if (scrollToSection(hero.primaryCta.targetId)) {
      event.preventDefault();
    }
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        <img
          src="/images/hero-hvac-dallas.webp"
          srcSet="/images/hero-hvac-dallas-480.webp 480w, /images/hero-hvac-dallas-768.webp 768w, /images/hero-hvac-dallas.webp 1344w"
          sizes="100vw"
          alt=""
          width={1344}
          height={756}
          className="hero__image"
          decoding="sync"
          fetchPriority="high"
        />
        <div className="hero__scrim" />
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <MapPin size={16} aria-hidden="true" className="hero__eyebrow-icon" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1 id="hero-heading" className="hero__title hero-anim hero-anim--1">
            {hero.heading}
          </h1>

          <p className="hero__subtitle hero-anim hero-anim--2">
            {hero.supportingLine}
          </p>

          <div className="hero__actions hero-anim hero-anim--3">
            <Button
              href={hero.primaryCta.href}
              variant="primary"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              onClick={handleQuoteScroll}
              className="hero__cta-btn"
            >
              {hero.primaryCta.label}
            </Button>

            <Button
              href={phone.href}
              variant="outline-light"
              size="lg"
              icon={Phone}
              className="hero__cta-btn"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>

          <ul className="hero__highlights hero-anim hero-anim--4" aria-label="Service guarantees">
            {hero.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <li key={item} className="hero__highlight-item">
                  <Icon size={17} className="hero__highlight-icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
