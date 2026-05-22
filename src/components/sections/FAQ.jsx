import { useState } from 'react';
import { FAQS } from '../../data/siteData';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';
import styles from './FAQ.module.css';

function FAQItem({ q, a, open, onToggle }) {
  return (
    <div className={`${styles.item} ${open ? styles.open : ''}`}>
      <button className={styles.question} onClick={onToggle} aria-expanded={open}>
        <span>{q}</span>
        <span className={styles.icon} aria-hidden="true">+</span>
      </button>
      <div className={styles.answer}>
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className={styles.section} id="faq">
      <Reveal>
        <SectionHeader
          label="Questions & Answers"
          title="Frequently Asked <em>Questions</em>"
          center
        />
      </Reveal>

      <Reveal delay={100}>
        <div className={styles.list}>
          {FAQS.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              open={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
