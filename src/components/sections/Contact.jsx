import { useState } from 'react';
import { SITE } from '../../data/siteData';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import styles from './Contact.module.css';

const AREAS = ['Personal Injury', 'Business Law', 'Immigration Law', 'Other / Not Sure'];

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.22 2.18 2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);
const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const DETAILS = [
  { icon: <PhoneIcon/>, label: 'Phone',        content: <><a href={SITE.phoneHref}>{SITE.phone}</a><br/><small>Free consultations available</small></> },
  { icon: <MailIcon/>,  label: 'Email',        content: <a href={`mailto:${SITE.email}`}>{SITE.email}</a> },
  { icon: <PinIcon/>,   label: 'Office',       content: SITE.address },
  { icon: <ClockIcon/>, label: 'Office Hours', content: <>{SITE.hours}<br/>{SITE.hoursExtra}</> },
];

export default function Contact() {
  const [form, setForm] = useState({ fname: '', lname: '', phone: '', email: '', area: '', message: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.fname.trim()) errs.fname = 'Required';
    if (!form.lname.trim()) errs.lname = 'Required';
    if (!form.phone.trim()) errs.phone = 'Required';
    if (!form.email.trim() || !form.email.includes('@')) errs.email = 'Valid email required';
    return errs;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSendError('');
    setSending(true);
    try {
      const res = await fetch(SITE.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: `${form.fname} ${form.lname}`.trim(),
          phone: form.phone,
          email: form.email,
          practiceArea: form.area || 'Not specified',
          message: form.message,
          _replyto: form.email,
          _subject: `New consultation request from ${form.fname} ${form.lname}`,
        }),
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      setSuccess(true);
      setForm({ fname: '', lname: '', phone: '', email: '', area: '', message: '' });
      setTimeout(() => setSuccess(false), 6000);
    } catch {
      setSendError(`Sorry, your request could not be sent. Please call us at ${SITE.phone} or email ${SITE.email}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className={styles.section} id="contact">
      <Reveal className={styles.info}>
        <SectionHeader
          label="Get in Touch"
          title="Let Us Fight <em>for You</em>"
          body="Contact our office to schedule your free consultation. We are ready to review your case and help you understand your legal options."
        />
        <div className={styles.details}>
          {DETAILS.map((d, i) => (
            <div key={i} className={styles.detail}>
              <div className={styles.detailIcon}>{d.icon}</div>
              <div>
                <strong>{d.label}</strong>
                <span>{d.content}</span>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className={styles.formWrap} delay={150}>
        <div className={styles.formCard}>
          <h3>Request a Free Consultation</h3>
          <p className={styles.formNote}>
            Fill out the form below and we will contact you within one business day.
          </p>
          <form onSubmit={submit} noValidate>
            <div className={styles.row}>
              <div className={styles.group}>
                <label>First Name *</label>
                <input type="text" value={form.fname} onChange={update('fname')} placeholder="John" className={errors.fname ? styles.err : ''} />
                {errors.fname && <span className={styles.errMsg}>{errors.fname}</span>}
              </div>
              <div className={styles.group}>
                <label>Last Name *</label>
                <input type="text" value={form.lname} onChange={update('lname')} placeholder="Smith" className={errors.lname ? styles.err : ''} />
                {errors.lname && <span className={styles.errMsg}>{errors.lname}</span>}
              </div>
            </div>
            <div className={styles.row}>
              <div className={styles.group}>
                <label>Phone *</label>
                <input type="tel" value={form.phone} onChange={update('phone')} placeholder="(619) 555-0000" className={errors.phone ? styles.err : ''} />
                {errors.phone && <span className={styles.errMsg}>{errors.phone}</span>}
              </div>
              <div className={styles.group}>
                <label>Email *</label>
                <input type="email" value={form.email} onChange={update('email')} placeholder="john@email.com" className={errors.email ? styles.err : ''} />
                {errors.email && <span className={styles.errMsg}>{errors.email}</span>}
              </div>
            </div>
            <div className={styles.group}>
              <label>Practice Area</label>
              <select value={form.area} onChange={update('area')}>
                <option value="">Select a practice area</option>
                {AREAS.map((a) => <option key={a}>{a}</option>)}
              </select>
            </div>
            <div className={styles.group}>
              <label>Tell Us About Your Case</label>
              <textarea value={form.message} onChange={update('message')} placeholder="Briefly describe your situation..." rows={4} />
            </div>
            <p className={styles.disclaimer}>
              Submitting this form does not create an attorney-client relationship. Do not send confidential or time-sensitive information through this form.
            </p>
            <Button type="submit" variant="primary" fullWidth disabled={sending}>
              {sending ? 'Sending…' : 'Submit Request →'}
            </Button>
            {sendError && <div className={styles.sendError} role="alert">{sendError}</div>}
            {success && (
              <div className={styles.success}>
                ✓ Thank you. We will contact you within one business day to schedule your consultation.
              </div>
            )}
          </form>
        </div>
      </Reveal>
    </section>
  );
}
