import { MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import './AreasWeServe.css';

export default function AreasWeServe() {
  const { areas } = SITE_CONFIG;
  const [sectionRef, isVisible] = useInView({ threshold: 0.14 });

  return (
    <section
      id="areas"
      ref={sectionRef}
      className="section areas-section"
      aria-labelledby="areas-heading"
    >
      <div className="container">
        <SectionHeading
          id="areas-heading"
          eyebrow={areas.eyebrow}
          title={areas.heading}
          intro={areas.intro}
          isVisible={isVisible}
        />

        <ul className="areas-grid">
          {areas.locations.map((loc, index) => (
            <li
              key={loc.name}
              className={`area-tile reveal ${isVisible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': `${100 + index * 95}ms` }}
            >
              <div className="area-tile__icon" aria-hidden="true">
                <MapPin size={20} strokeWidth={2.1} />
              </div>
              <div className="area-tile__content">
                <h3 className="area-tile__name">{loc.name}</h3>
                <p className="area-tile__meta">{loc.area}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
