import { STATS } from '../../data/siteData';
import Reveal from '../ui/Reveal';
import styles from './StatsBar.module.css';

export default function StatsBar() {
  return (
    <section className={styles.section} id="why">
      <Reveal>
        <div className={styles.grid}>
          {STATS.map((s, i) => (
            <div key={i} className={styles.item}>
              <strong className={styles.value}>{s.value}</strong>
              <span className={styles.label}>{s.label}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
