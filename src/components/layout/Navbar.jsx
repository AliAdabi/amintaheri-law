import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ScalesLogo from '../ui/ScalesLogo';
import { NAV_LINKS, SITE } from '../../data/siteData';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [location]);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    if (href.startsWith('/#')) {
      const id = href.slice(2);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    }
  };

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <Link to="/" className={styles.logo} aria-label="Home">
          <ScalesLogo size={scrolled ? 36 : 44} />
          <div className={styles.logoText}>
            <span className={styles.logoSub}>Law Office of</span>
            <span className={styles.logoName}>Kamran Amintaheri</span>
          </div>
        </Link>

        {/* Desktop links */}
        <ul className={styles.links}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={styles.link}
                onClick={() => handleNavClick(link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/#contact" className={styles.cta} onClick={() => handleNavClick('/#contact')}>
              Free Consultation
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={styles.drawerLink}
            onClick={() => handleNavClick(link.href)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="/#contact"
          className={styles.drawerCta}
          onClick={() => handleNavClick('/#contact')}
        >
          Free Consultation →
        </a>
        <a href={SITE.phoneHref} className={styles.drawerPhone}>
          {SITE.phone}
        </a>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div className={styles.overlay} onClick={() => setMenuOpen(false)} />
      )}
    </>
  );
}
