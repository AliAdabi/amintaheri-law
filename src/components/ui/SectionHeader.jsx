import styles from './SectionHeader.module.css';

export default function SectionHeader({ label, title, body, center = false }) {
  return (
    <div className={`${styles.wrap} ${center ? styles.center : ''}`}>
      {label && <p className={styles.label}>{label}</p>}
      <h2
        className={styles.title}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      <div className={styles.line} />
      {body && <p className={styles.body}>{body}</p>}
    </div>
  );
}
