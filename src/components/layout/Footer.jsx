import ScalesLogo from '../ui/ScalesLogo';
import { SITE, NAV_LINKS, PRACTICE_AREAS } from '../../data/siteData';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        {/* Brand */}
        <div className={styles.brand}>
          <a href="/" className={styles.logo}>
            <ScalesLogo size={38} />
            <div className={styles.logoText}>
              <span>Law Office of</span>
              <span>Kamran Amintaheri</span>
            </div>
          </a>
          <p className={styles.brandBody}>
            Providing strategic, compassionate legal representation in Personal Injury,
            Business Law, and Immigration Law throughout San Diego and California.
          </p>
        </div>

        {/* Practice Areas */}
        <div className={styles.col}>
          <h5 className={styles.colHead}>Practice Areas</h5>
          <ul>
            {PRACTICE_AREAS.map((p) => (
              <li key={p.id}>
                <a href="/#practice">{p.title}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div className={styles.col}>
          <h5 className={styles.colHead}>Quick Links</h5>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.col}>
          <h5 className={styles.colHead}>Contact Us</h5>
          <ul>
            <li><a href={SITE.phoneHref}>{SITE.phone}</a></li>
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><span>{SITE.city}</span></li>
            <li><a href="/#contact">Free Consultation</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>
          <strong>© {year} Law Office of Kamran Amintaheri. All rights reserved.</strong>&nbsp;
          The information on this website is for general informational purposes only and does not constitute legal advice.
          No attorney-client relationship is formed by viewing this website or submitting an inquiry.
          Past results do not guarantee future outcomes. Attorney licensed in California.
        </p>
        <div className={styles.legal}>
          <a href="/privacy">Privacy Policy</a>
          <span>|</span>
          <a href="/disclaimer">Disclaimer</a>
        </div>
      </div>
    </footer>
  );
}
