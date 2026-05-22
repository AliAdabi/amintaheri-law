import styles from './Legal.module.css';

export default function Disclaimer() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <p className={styles.label}>Legal</p>
        <h1 className={styles.title}>Legal Disclaimer</h1>
        <div className={styles.line} />

        <div className={styles.body}>
          <h2>Informational Purposes Only</h2>
          <p>The content on this website is provided for general informational purposes only and does not constitute legal advice. You should not act or refrain from acting based on information on this website without seeking the advice of a qualified attorney.</p>

          <h2>No Attorney-Client Relationship</h2>
          <p>Your use of this website and any communication through this website, including submitting a contact form, does not create an attorney-client relationship between you and the Law Office of Kamran Amintaheri. An attorney-client relationship is established only upon execution of a written retainer agreement.</p>

          <h2>No Guarantee of Results</h2>
          <p>Past results obtained in other legal matters do not guarantee or predict a similar result in any future matter handled by this firm. Every legal matter is unique and outcomes depend on the specific facts and applicable law.</p>

          <h2>Confidential Information</h2>
          <p>Do not submit confidential, time-sensitive, or privileged information through the contact form on this website. For urgent legal matters, please call our office directly.</p>

          <h2>Jurisdiction</h2>
          <p>Attorney Kamran Amintaheri is licensed to practice law in the State of California. Nothing on this website constitutes an offer to represent clients outside California, except where expressly permitted by applicable law.</p>
        </div>
      </div>
    </main>
  );
}
