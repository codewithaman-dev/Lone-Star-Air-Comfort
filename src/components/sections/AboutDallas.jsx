import { CheckCircle2, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useInView } from '../../hooks/useInView';
import aboutPhoto from '../../assets/about-hvac-dallas.webp';
import Button from '../ui/Button';
import './AboutDallas.css';

export default function AboutDallas() {
  const { about, phone } = SITE_CONFIG;
  const [sectionRef, isVisible] = useInView({ threshold: 0.16 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section about-dallas"
      aria-labelledby="about-dallas-heading"
    >
      <div className="container about-dallas__grid">
        <div
          className={`about-dallas__media reveal ${isVisible ? 'is-visible' : ''}`}
          style={{ '--reveal-delay': '60ms' }}
        >
          <div className="about-dallas__image-frame">
            <img
              src={aboutPhoto}
              alt={about.imageAlt}
              width={800}
              height={600}
              className="about-dallas__image"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about-dallas__badge">
            <CheckCircle2 size={18} className="about-dallas__badge-icon" aria-hidden="true" />
            <span>Built for Dallas, TX Summers</span>
          </div>
        </div>

        <div
          className={`about-dallas__content reveal ${isVisible ? 'is-visible' : ''}`}
          style={{ '--reveal-delay': '180ms' }}
        >
          <p className="about-dallas__eyebrow">{about.eyebrow}</p>
          <h2 id="about-dallas-heading" className="about-dallas__heading">
            {about.heading}
          </h2>
          <p className="about-dallas__body">{about.body}</p>

          <div className="about-dallas__actions">
            <Button href="#quote" variant="primary" size="md">
              Request Dallas Service
            </Button>
            <Button href={phone.href} variant="outline-navy" size="md" icon={Phone}>
              {phone.display}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
