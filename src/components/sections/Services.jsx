import { Flame, Snowflake, Wind } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import './Services.css';

const SERVICE_ICONS = {
  'ac-repair': Snowflake,
  'furnace-installation': Flame,
  'duct-cleaning': Wind,
};

export default function Services() {
  const { services } = SITE_CONFIG;
  const [sectionRef, isVisible] = useInView({ threshold: 0.14 });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section services-section"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <SectionHeading
          id="services-heading"
          eyebrow={services.eyebrow}
          title={services.heading}
          intro={services.intro}
          isVisible={isVisible}
        />

        <div className="services-grid">
          {services.items.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] || Snowflake;
            return (
              <article
                key={service.id}
                className={`service-card reveal ${isVisible ? 'is-visible' : ''}`}
                style={{ '--reveal-delay': `${120 + index * 130}ms` }}
              >
                <div className="service-card__icon-wrap" aria-hidden="true">
                  <Icon size={26} strokeWidth={2} />
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__description">{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
