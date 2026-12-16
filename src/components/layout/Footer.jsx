import { MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import './Footer.css';

export default function Footer() {
  const { businessName, location, phone, copyrightYear, navLinks } = SITE_CONFIG;

  return (
    <footer id="contact" className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <div className="site-footer__logo">
            <span className="site-footer__logo-accent" aria-hidden="true" />
            <span className="site-footer__logo-text">{businessName}</span>
          </div>
          <p className="site-footer__tagline">
            Trusted residential heating and air conditioning service for homeowners across{' '}
            {location.short}.
          </p>
        </div>

        <div className="site-footer__details">
          <h2 className="site-footer__heading">Contact</h2>
          <ul className="site-footer__contact-list">
            <li className="site-footer__contact-item">
              <MapPin size={17} className="site-footer__icon" aria-hidden="true" />
              <span>{location.short}</span>
            </li>
            <li className="site-footer__contact-item">
              <Phone size={17} className="site-footer__icon" aria-hidden="true" />
              <a href={phone.href} className="site-footer__phone-link">
                {phone.display}
              </a>
            </li>
          </ul>
        </div>

        <div className="site-footer__nav">
          <h2 className="site-footer__heading">Quick Links</h2>
          <ul className="site-footer__nav-list">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="site-footer__nav-link">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#areas" className="site-footer__nav-link">
                Areas We Serve
              </a>
            </li>
            <li>
              <a href="#faq" className="site-footer__nav-link">
                FAQ
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <p className="site-footer__copyright">
            &copy; {copyrightYear} {businessName}. All rights reserved.
          </p>
          <p className="site-footer__service-area">{location.short}</p>
        </div>
      </div>
    </footer>
  );
}
