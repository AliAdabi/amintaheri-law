import styles from './Legal.module.css';

export default function Privacy() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <p className={styles.label}>Legal</p>
        <h1 className={styles.title}>Privacy Policy</h1>
        <div className={styles.line} />

        <div className={styles.body}>
          <p>Last updated: {new Date().getFullYear()}</p>

          <h2>Information We Collect</h2>
          <p>When you submit an inquiry through our contact form, we collect the information you provide, including your name, phone number, email address, and a description of your legal matter. We do not collect personal information through cookies or tracking technologies beyond standard analytics.</p>

          <h2>How We Use Your Information</h2>
          <p>We use the information you provide solely to respond to your inquiry and schedule a consultation. We do not sell, rent, or share your personal information with third parties, except as required by law.</p>

          <h2>Attorney-Client Privilege</h2>
          <p>Submitting a contact form or inquiry does not create an attorney-client relationship. Please do not include confidential or sensitive legal information in your initial inquiry. An attorney-client relationship is established only upon the execution of a written engagement agreement.</p>

          <h2>Data Security</h2>
          <p>We take reasonable measures to protect the information you submit. However, no internet transmission is completely secure, and we cannot guarantee absolute security of data transmitted to or from our website.</p>

          <h2>Contact Us</h2>
          <p>If you have questions about this Privacy Policy, please contact us at info@amintaheri.law.</p>
        </div>
      </div>
    </main>
  );
}
