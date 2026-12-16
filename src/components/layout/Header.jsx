import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { scrollToSection } from '../../utils/scrollToSection';
import Button from '../ui/Button';
import './Header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const hamburgerBtnRef = useRef(null);

  const closeMenu = useCallback(({ restoreFocus = false } = {}) => {
    document.body.style.overflow = '';
    setIsMenuOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        hamburgerBtnRef.current?.focus();
      });
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    const rafId = requestAnimationFrame(handleScroll);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 900 && isMenuOpen) {
        closeMenu();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && isMenuOpen) {
        closeMenu({ restoreFocus: true });
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen, closeMenu]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  const handleNavClick = (event, href) => {
    const wasOpen = isMenuOpen;
    closeMenu();
    const targetId = href.replace('#', '');
    if (document.getElementById(targetId)) {
      event.preventDefault();
      if (wasOpen) {
        requestAnimationFrame(() => scrollToSection(targetId));
      } else {
        scrollToSection(targetId);
      }
    }
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a
            href="#home"
            className="site-logo"
            onClick={(e) => handleNavClick(e, '#home')}
            aria-label={`${SITE_CONFIG.businessName} — Home`}
          >
            <span className="site-logo__accent" aria-hidden="true" />
            <span className="site-logo__text">{SITE_CONFIG.businessName}</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <ul className="desktop-nav__list">
              {SITE_CONFIG.navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="desktop-nav__link"
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <Button
              href={SITE_CONFIG.phone.href}
              variant="navy"
              size="sm"
              icon={Phone}
              className="header-call-btn"
            >
              <span className="header-call-btn__prefix">Call Now: </span>
              {SITE_CONFIG.phone.display}
            </Button>

            <button
              ref={hamburgerBtnRef}
              type="button"
              className="hamburger-btn"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <span className={`hamburger-btn__icon ${isMenuOpen ? 'is-open' : ''}`}>
                {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop & Drawer rendered outside <header> so backdrop-filter never traps fixed positioning */}
      <div
        className={`mobile-backdrop ${isMenuOpen ? 'is-open' : ''}`}
        onClick={() => closeMenu({ restoreFocus: true })}
        aria-hidden="true"
      />

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${isMenuOpen ? 'is-open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
          <ul className="mobile-drawer__list">
            {SITE_CONFIG.navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-drawer__link"
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer__cta">
            <Button
              href={SITE_CONFIG.phone.href}
              variant="navy"
              size="md"
              icon={Phone}
              fullWidth
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => closeMenu()}
            >
              Call Now: {SITE_CONFIG.phone.display}
            </Button>

            <Button
              href={SITE_CONFIG.hero.primaryCta.href}
              variant="primary"
              size="md"
              fullWidth
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={(e) => handleNavClick(e, SITE_CONFIG.hero.primaryCta.href)}
            >
              {SITE_CONFIG.hero.primaryCta.label}
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
