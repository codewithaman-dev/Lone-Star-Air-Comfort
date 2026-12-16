import { useState } from 'react';
import { CheckCircle2, Phone, Send } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useInView } from '../../hooks/useInView';
import Button from '../ui/Button';
import './QuoteSection.css';

const INITIAL_VALUES = {
  name: '',
  phone: '',
  service: SITE_CONFIG.quote.services[0],
};

function stripPhoneFormatting(value) {
  return value.replace(/[\s\-().+/]/g, '');
}

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  const cleanedPhone = stripPhoneFormatting(values.phone);
  if (!cleanedPhone) {
    errors.phone = 'Please enter your 10-digit phone number.';
  } else if (!/^\d{10}$/.test(cleanedPhone)) {
    errors.phone = 'Phone number must contain exactly 10 digits (e.g., (555) 010-6630).';
  }

  return errors;
}

export default function QuoteSection() {
  const { quote, phone } = SITE_CONFIG;
  const [sectionRef, isVisible] = useInView({ threshold: 0.14 });
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submittedInfo, setSubmittedInfo] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (submittedInfo) {
      setSubmittedInfo(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedInfo(null);
      return;
    }

    setErrors({});
    setSubmittedInfo({
      name: values.name.trim(),
      service: values.service,
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <section
      id="quote"
      ref={sectionRef}
      className="section quote-section"
      aria-labelledby="quote-heading"
    >
      <div className="container quote-grid">
        <div
          className={`quote-intro reveal ${isVisible ? 'is-visible' : ''}`}
          style={{ '--reveal-delay': '60ms' }}
        >
          <p className="quote-intro__eyebrow">{quote.eyebrow}</p>
          <h2 id="quote-heading" className="quote-intro__heading">
            {quote.heading}
          </h2>
          <p className="quote-intro__copy">{quote.intro}</p>

          <div className="quote-direct-card">
            <p className="quote-direct-card__label">Prefer to speak with our Dallas team directly?</p>
            <a href={phone.href} className="quote-direct-card__phone">
              <Phone size={18} aria-hidden="true" />
              <span>{phone.display}</span>
            </a>
          </div>
        </div>

        <div
          className={`quote-card reveal ${isVisible ? 'is-visible' : ''}`}
          style={{ '--reveal-delay': '180ms' }}
        >
          <form className="quote-form" onSubmit={handleSubmit} noValidate>
            <div className="quote-field">
              <label htmlFor="quote-name" className="quote-field__label">
                Name
              </label>
              <input
                id="quote-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                value={values.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'quote-name-error' : undefined}
                className={`quote-field__input ${errors.name ? 'quote-field__input--error' : ''}`}
              />
              {errors.name && (
                <p id="quote-name-error" className="quote-field__error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="quote-field">
              <label htmlFor="quote-phone" className="quote-field__label">
                Phone
              </label>
              <input
                id="quote-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="(555) 010-6630"
                value={values.phone}
                onChange={handleChange}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
                className={`quote-field__input ${errors.phone ? 'quote-field__input--error' : ''}`}
              />
              {errors.phone && (
                <p id="quote-phone-error" className="quote-field__error" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="quote-field">
              <label htmlFor="quote-service" className="quote-field__label">
                Service
              </label>
              <select
                id="quote-service"
                name="service"
                value={values.service}
                onChange={handleChange}
                className="quote-field__input quote-field__select"
              >
                {quote.services.map((serviceName) => (
                  <option key={serviceName} value={serviceName}>
                    {serviceName}
                  </option>
                ))}
              </select>
            </div>

            <Button type="submit" variant="primary" size="lg" icon={Send} fullWidth>
              Send
            </Button>

            {submittedInfo && (
              <div className="quote-success" role="status" aria-live="polite">
                <CheckCircle2 size={20} className="quote-success__icon" aria-hidden="true" />
                <div>
                  <p className="quote-success__title">
                    Thank you, {submittedInfo.name}!
                  </p>
                  <p className="quote-success__body">
                    Your {submittedInfo.service} quote request has been validated. For immediate
                    assistance in Dallas, call {phone.display}.
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
