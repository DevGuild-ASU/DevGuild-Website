// @ts-check

import { useState, useSyncExternalStore } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FACEBOOK_URL } from '../data/guild.js';
import styles from './Contact.module.css';

/** @type {Record<string, string>} */
const SUBJECTS = {
  general: 'General question',
  membership: 'Membership',
  partnerships: 'Partnership or sponsorship',
  privacy: 'Privacy request',
};

const noChanges = () => () => {};

// The site has no mail server. The form prepares the message, and the visitor
// sends it on Facebook. It never says that a message was sent.
export default function Contact() {
  const [params] = useSearchParams();
  // The ready-made HTML does not know the address, so it starts without a subject.
  const about = useSyncExternalStore(noChanges, () => params.get('about') ?? '', () => '');
  const [form, setForm] = useState({ name: '', subject: '', message: '' });
  const subject = form.subject || (about in SUBJECTS ? about : 'general');
  const [ready, setReady] = useState('');
  const [copied, setCopied] = useState(false);

  const change = (/** @type {React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>} */ e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const copy = async (/** @type {string} */ text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const prepare = (/** @type {React.FormEvent} */ e) => {
    e.preventDefault();
    const text = `${SUBJECTS[subject]}\n\n${form.message.trim()}\n\nFrom: ${form.name.trim()}`;
    setReady(text);
    copy(text);
  };

  return (
    <div className={`container ${styles.contactSection}`}>
      <h1 className={styles.title}>Talk to the Guild</h1>
      <p className={styles.intro}>
        Ask about membership, propose a project, or offer support. We answer messages on our Facebook page.
      </p>

      <div className={styles.contactGrid}>
        <div className={styles.formCard}>
          {ready ? (
            <div className={styles.ready} role="status">
              <h2>{copied ? 'Your message is copied' : 'Your message is ready'}</h2>
              <p>
                {copied ? 'Open our Facebook page and paste it in a message.' : 'Copy this text. Then open our Facebook page and paste it in a message.'}
              </p>
              <pre>{ready}</pre>
              <div>
                <a className="button" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                  Open our Facebook page
                </a>
                <button type="button" className="textLink" onClick={() => copy(ready)}>Copy again</button>
                <button type="button" className="textLink" onClick={() => setReady('')}>Change the message</button>
              </div>
            </div>
          ) : (
            <form onSubmit={prepare}>
              <div className={styles.formGroup}>
                <label htmlFor="contact-name" className={styles.formLabel}>Your name</label>
                <input id="contact-name" name="name" type="text" autoComplete="name" required className={styles.formInput} value={form.name} onChange={change} />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="contact-subject" className={styles.formLabel}>Subject</label>
                <select id="contact-subject" name="subject" className={styles.formSelect} value={subject} onChange={change}>
                  {Object.entries(SUBJECTS).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="contact-message" className={styles.formLabel}>Message</label>
                <textarea id="contact-message" name="message" required rows={6} className={styles.formTextarea} value={form.message} onChange={change} />
              </div>

              <button type="submit" className={`button ${styles.submitBtn}`}>Copy message for Facebook</button>
            </form>
          )}
        </div>

        <div className={styles.infoColumn}>
          <div className={styles.infoCard}>
            <h2>Facebook</h2>
            <p>This is the fastest way to reach us. We also announce events and intakes there.</p>
            <a className="textLink" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
              Open our Facebook page
            </a>
          </div>
          <div className={styles.infoCard}>
            <h2>Guild room</h2>
            <p>MIS Development Office, second floor of the Quadrangle, ASU Kalibo Campus.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
