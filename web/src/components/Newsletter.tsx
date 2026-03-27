import emailjs from '@emailjs/browser';
import { useRef, useState } from 'react';
import styles from './Newsletter.module.css';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Newsletter() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current!,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="newsletter" className={styles.section}>
      <div className={styles.inner}>

        <div className={styles.quote} aria-hidden="true">
          &ldquo;No experience needed.<br />Just show up.&rdquo;
        </div>

        <div className={styles.formWrapper}>
          <p className={styles.eyebrow}>Stay in the Loop</p>
          <h2 className={styles.headline}>Be the first to know about upcoming workshops.</h2>

          {status === 'success' ? (
            <div className={styles.successState}>
              <div className={styles.successIcon}>✓</div>
              <p className={styles.successTitle}>You&rsquo;re on the list!</p>
              <p className={styles.successSub}>We&rsquo;ll be in touch soon with dates, venues, and everything you need to know. See you there, Dad.</p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className={styles.form} noValidate>
              <div className={styles.fields}>
                <div className={styles.field}>
                  <label htmlFor="from_name" className={styles.label}>Your Name</label>
                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    className={styles.input}
                    placeholder="Mike"
                    required
                    disabled={status === 'sending'}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="reply_to" className={styles.label}>Email Address</label>
                  <input
                    id="reply_to"
                    name="reply_to"
                    type="email"
                    className={styles.input}
                    placeholder="mike@example.com"
                    required
                    disabled={status === 'sending'}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="daughter_age" className={styles.label}>
                    Your kid&rsquo;s age?{' '}
                    <span className={styles.optional}>(optional)</span>
                  </label>
                  <input
                    id="daughter_age"
                    name="daughter_age"
                    type="text"
                    className={styles.input}
                    placeholder="e.g. 6"
                    disabled={status === 'sending'}
                  />
                </div>
              </div>

              <button
                type="submit"
                className={styles.submit}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <>
                    <span className={styles.spinner} aria-hidden="true" />
                    Sending&hellip;
                  </>
                ) : (
                  'Count Me In →'
                )}
              </button>

              {status === 'error' && (
                <p className={styles.errorMsg} role="alert">
                  Something went wrong — please try again or email us directly.
                </p>
              )}
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
