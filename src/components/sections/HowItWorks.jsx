import { SITE_CONFIG } from '../../data/siteConfig';
import { useInView } from '../../hooks/useInView';
import SectionHeading from '../ui/SectionHeading';
import './HowItWorks.css';

export default function HowItWorks() {
  const { howItWorks } = SITE_CONFIG;
  const [sectionRef, isVisible] = useInView({ threshold: 0.12 });

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="section how-works"
      aria-labelledby="how-it-works-heading"
    >
      <div className="container">
        <SectionHeading
          id="how-it-works-heading"
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.heading}
          intro={howItWorks.intro}
          isVisible={isVisible}
        />

        <div className={`how-works__timeline ${isVisible ? 'is-visible' : ''}`}>
          {/* Horizontal desktop track + animated fill */}
          <div className="how-works__track how-works__track--desktop" aria-hidden="true">
            <span className="how-works__track-fill how-works__track-fill--desktop" />
          </div>

          <ol className="how-works__steps">
            {howItWorks.steps.map((step, index) => {
              const isLast = index === howItWorks.steps.length - 1;
              return (
                <li
                  key={step.number}
                  className={`how-works__step ${isVisible ? 'is-visible' : ''}`}
                  style={{
                    '--step-delay': `${index * 200}ms`,
                    '--segment-delay': `${100 + index * 260}ms`,
                  }}
                >
                  {!isLast && (
                    <span className="how-works__track how-works__track--mobile" aria-hidden="true">
                      <span className="how-works__track-fill how-works__track-fill--mobile" />
                    </span>
                  )}

                  <div className="how-works__badge" aria-hidden="true">
                    <span className="how-works__number">{step.number}</span>
                  </div>

                  <div className="how-works__body">
                    <h3 className="how-works__step-title">
                      <span className="sr-only">Step {step.number}: </span>
                      {step.title}
                    </h3>
                    <p className="how-works__step-desc">{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
