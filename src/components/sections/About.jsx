import { VALUES } from '../../data/siteData';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import styles from './About.module.css';
import kamranPhoto from '../../KamranPhoto.JPG';

export default function About() {
  return (
    <section className={styles.section} id="about">
      <Reveal className={styles.imageWrap}>
          <img
              src={kamranPhoto}
              alt="Attorney Kamran Amintaheri, San Diego CA"
              className={styles.image}
              loading="lazy"
          />
        <div className={styles.badge}>
          <strong>15+</strong>
          <span>Years of Practice</span>
        </div>
      </Reveal>

      <Reveal className={styles.content} delay={150}>
        <SectionHeader
          label="About the Firm"
          title="Dedicated to Our Clients.<br/><em>Driven by Results.</em>"
          body="The Law Office of Kamran Amintaheri is a client-focused practice committed to delivering exceptional legal services with integrity, transparency, and personalized attention. Attorney Amintaheri brings deep expertise and a genuine passion for justice to every case he handles in San Diego and throughout California."
        />

        <div className={styles.values}>
          {VALUES.map((v, i) => (
            <div key={i} className={styles.value}>
              <div className={styles.valueIcon} aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="var(--black)">
                  <path d="M8 1l1.5 3 3.5.5-2.5 2.5.5 3.5L8 9l-3 1.5.5-3.5L3 4.5 6.5 4z"/>
                </svg>
              </div>
              <div>
                <h4 className={styles.valueTitle}>{v.title}</h4>
                <p className={styles.valueBody}>{v.body}</p>
              </div>
            </div>
          ))}
        </div>

        <Button href="/#contact" variant="primary">Schedule a Consultation →</Button>
      </Reveal>
    </section>
  );
}
