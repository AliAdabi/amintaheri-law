import { SITE, STATS } from '../../data/siteData';
import Button from '../ui/Button';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.bg} aria-hidden="true" />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.content}>
        <p className={styles.label}>{SITE.city}</p>

        <h1 className={styles.heading}>
          Strategic Advocacy.<br />
          <em>Real Results.</em>
        </h1>

        <p className={styles.sub}>
          The Law Office of Kamran Amintaheri provides aggressive, compassionate legal
          representation tailored to your unique situation. We listen. We strategize.
          We fight for the best possible outcome.
        </p>

        <div className={styles.btns}>
          <Button href="/#contact" variant="primary">Free Consultation →</Button>
          <Button href={SITE.phoneHref} variant="outline">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.22 2.18 2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            {SITE.phone}
          </Button>
        </div>

        <div className={styles.stats}>
          {STATS.map((s, i) => (
            <>
              {i > 0 && <div key={`div-${i}`} className={styles.divider} aria-hidden="true" />}
              <div key={s.label} className={styles.stat}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            </>
          ))}
        </div>
      </div>

      {/* Floating commitment card */}
      <div className={styles.card} aria-hidden="true">
        <div className={styles.cardIcon}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5">
            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
          </svg>
        </div>
        <h3 className={styles.cardTitle}>Your Case.<br/>Our Commitment.</h3>
        <div className={styles.cardLine} />
        <p className={styles.cardBody}>We listen. We strategize.<br/>We fight for the best possible outcome.</p>
      </div>
    </section>
  );
}
