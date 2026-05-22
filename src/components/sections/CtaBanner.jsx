import Button from '../ui/Button';
import styles from './CtaBanner.module.css';

export default function CtaBanner() {
  return (
    <div className={styles.banner}>
      <div className={styles.text}>
        <h2>Ready to Discuss Your Case?</h2>
        <p>Contact us today for a free, no-obligation consultation. Let us help you understand your rights and options.</p>
      </div>
      <Button href="/#contact" variant="dark">Request a Free Consultation →</Button>
    </div>
  );
}
