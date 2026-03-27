import styles from './Hero.module.css';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero}>
      {/* Grain texture overlay */}
      <div className={styles.grain} aria-hidden="true" />

      {/* Decorative comb/scissors watermark */}
      <div className={styles.watermark} aria-hidden="true">
        <svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Comb shape */}
          <rect x="10" y="10" width="180" height="40" rx="8" fill="currentColor" />
          <rect x="20" y="50" width="14" height="80" rx="4" fill="currentColor" />
          <rect x="46" y="50" width="14" height="80" rx="4" fill="currentColor" />
          <rect x="72" y="50" width="14" height="80" rx="4" fill="currentColor" />
          <rect x="98" y="50" width="14" height="80" rx="4" fill="currentColor" />
          <rect x="124" y="50" width="14" height="80" rx="4" fill="currentColor" />
          <rect x="150" y="50" width="14" height="80" rx="4" fill="currentColor" />
          <rect x="166" y="50" width="14" height="80" rx="4" fill="currentColor" />
          {/* Hair strand curves */}
          <path d="M40 160 Q60 180 40 220 Q20 260 40 280" stroke="currentColor" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M100 160 Q120 185 100 225 Q80 265 100 285" stroke="currentColor" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M160 160 Q180 180 160 220 Q140 260 160 280" stroke="currentColor" strokeWidth="8" strokeLinecap="round" fill="none" />
        </svg>
      </div>

      <div className={styles.content}>
        <div className={styles.badge}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="6" cy="6" r="2" fill="currentColor" />
          </svg>
          DuPage County, Illinois
        </div>

        <h1 className={styles.headline}>
          <span className={`${styles.line} ${styles.line1}`}>Dads.</span>
          <span className={`${styles.line} ${styles.line2}`}>Hair.</span>
          <span className={`${styles.line} ${styles.line3}`}>Let&rsquo;s do this.</span>
        </h1>

        <p className={`${styles.subheadline} ${styles.fadeUp}`}>
          A BYOB hair styling workshop where dads learn to style their kids&rsquo; hair.
        </p>

        <div className={`${styles.actions} ${styles.fadeUp} ${styles.fadeUpDelay}`}>
          <button
            className={styles.btnPrimary}
            onClick={() => scrollTo('newsletter')}
          >
            Grab Your Spot
          </button>
          <button
            className={styles.btnSecondary}
            onClick={() => scrollTo('about')}
          >
            Learn More ↓
          </button>
        </div>
      </div>
    </section>
  );
}
