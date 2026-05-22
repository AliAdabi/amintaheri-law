import { TESTIMONIALS } from '../../data/siteData';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <Reveal>
        <SectionHeader
          label="Client Testimonials"
          title="Trusted by Our <em>Clients</em>"
          center
        />
      </Reveal>

      <div className={styles.grid}>
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={i} delay={i * 100}>
            <div className={styles.card}>
              <div className={styles.quote}>&ldquo;</div>
              <div className={styles.stars}>
                {'★★★★★'.split('').map((s, j) => <span key={j}>{s}</span>)}
              </div>
              <p className={styles.text}>{t.quote}</p>
              <div className={styles.author}>
                <strong>{t.name}</strong>
                <span>{t.area}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <p className={styles.disclaimer}>
        Testimonials reflect individual client experiences. Past results do not guarantee future outcomes.
      </p>
    </section>
  );
}
