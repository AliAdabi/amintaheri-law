import { PRACTICE_AREAS } from '../../data/siteData';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import styles from './PracticeAreas.module.css';

const ICONS = {
  injury: (
    <svg viewBox="0 0 48 48" fill="none">
      <path d="M24 4C15.2 4 8 11.2 8 20c0 12 16 24 16 24s16-12 16-24c0-8.8-7.2-16-16-16z" stroke="#C9A84C" strokeWidth="1.5"/>
      <circle cx="24" cy="20" r="5" stroke="#C9A84C" strokeWidth="1.5"/>
    </svg>
  ),
  business: (
    <svg viewBox="0 0 48 48" fill="none">
      <rect x="6" y="16" width="36" height="26" rx="2" stroke="#C9A84C" strokeWidth="1.5"/>
      <path d="M16 16V12a8 8 0 0116 0v4" stroke="#C9A84C" strokeWidth="1.5"/>
      <line x1="24" y1="26" x2="24" y2="34" stroke="#C9A84C" strokeWidth="1.5"/>
      <line x1="20" y1="30" x2="28" y2="30" stroke="#C9A84C" strokeWidth="1.5"/>
    </svg>
  ),
  immigration: (
    <svg viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="18" stroke="#C9A84C" strokeWidth="1.5"/>
      <ellipse cx="24" cy="24" rx="8" ry="18" stroke="#C9A84C" strokeWidth="1.2"/>
      <line x1="6" y1="24" x2="42" y2="24" stroke="#C9A84C" strokeWidth="1.2"/>
      <line x1="8" y1="16" x2="40" y2="16" stroke="#C9A84C" strokeWidth="0.9"/>
      <line x1="8" y1="32" x2="40" y2="32" stroke="#C9A84C" strokeWidth="0.9"/>
    </svg>
  ),
};

export default function PracticeAreas() {
  return (
    <section className={styles.section} id="practice">
      <Reveal>
        <SectionHeader
          label="How We Can Help"
          title="Our Practice <em>Areas</em>"
          body="We focus on three core areas of law, allowing us to deliver deep expertise and dedicated attention to every client we serve."
        />
      </Reveal>

      <div className={styles.grid}>
        {PRACTICE_AREAS.map((area, i) => (
          <Reveal key={area.id} delay={i * 100}>
            <div className={styles.card}>
              <div className={styles.icon}>{ICONS[area.icon]}</div>
              <h3 className={styles.cardTitle}>{area.title}</h3>
              <p className={styles.cardBody}>{area.description}</p>
              <ul className={styles.list}>
                {area.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a href="/#contact" className={styles.link}>
                Schedule a Free Consultation <span>→</span>
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
