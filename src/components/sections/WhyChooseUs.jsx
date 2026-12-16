import { HeartHandshake, MapPin, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import './WhyChooseUs.css';

const BENEFIT_ICONS = {
  'local-dallas-focus': MapPin,
  'reliable-service': ShieldCheck,
  'customer-comfort': HeartHandshake,
};

export default function WhyChooseUs() {
  const { whyChooseUs } = SITE_CONFIG;
  const [sectionRef, isVisible] = useInView({ threshold: 0.16 });

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="section why-choose-us"
      aria-labelledby="why-choose-us-heading"
    >
      <div className="container">
        <SectionHeading
          id="why-choose-us-heading"
          eyebrow={whyChooseUs.eyebrow}
          title={whyChooseUs.heading}
          intro={whyChooseUs.intro}
          isVisible={isVisible}
        />

        <div className="why-grid">
          {whyChooseUs.items.map((item, index) => {
            const Icon = BENEFIT_ICONS[item.id] || ShieldCheck;
            return (
              <article
                key={item.id}
                className={`why-card reveal ${isVisible ? 'is-visible' : ''}`}
                style={{ '--reveal-delay': `${120 + index * 130}ms` }}
              >
                <div className="why-card__icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={2} />
                </div>
                <h3 className="why-card__title">{item.title}</h3>
                <p className="why-card__description">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
