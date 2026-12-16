import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import './FaqSection.css';

export default function FaqSection() {
  const { faq } = SITE_CONFIG;
  const [sectionRef, isVisible] = useInView({ threshold: 0.14 });
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="section faq-section"
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <SectionHeading
          id="faq-heading"
          eyebrow={faq.eyebrow}
          title={faq.heading}
          intro={faq.intro}
          isVisible={isVisible}
        />

        <div className="faq-list">
          {faq.items.map((item, index) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className={`faq-item reveal ${isVisible ? 'is-visible' : ''} ${
                  isOpen ? 'faq-item--open' : ''
                }`}
                style={{ '--reveal-delay': `${100 + index * 100}ms` }}
              >
                <h3 className="faq-item__heading">
                  <button
                    type="button"
                    id={buttonId}
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span className="faq-item__question">{item.question}</span>
                    <ChevronDown
                      size={20}
                      className="faq-item__chevron"
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className="faq-item__panel"
                >
                  <div className="faq-item__panel-inner">
                    <p className="faq-item__answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
