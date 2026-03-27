import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.inner}>

        {/* Left: Text */}
        <div className={styles.text}>
          <p className={styles.eyebrow}>About the Host</p>
          <h2 className={styles.headline}>Meet the Dad<br />Behind the Idea.</h2>

          <div className={styles.body}>
            <p>
              I&rsquo;m just a dad who panicked the first time my daughter asked for a braid before school. I stood there with a brush in my hand, completely lost — and I knew I wasn&rsquo;t alone. We love our kids more than anything, but nobody ever taught us this stuff.
            </p>
            <p>
              Dads &amp; Dos started as a simple idea: what if dads could learn to do their kids&rsquo; hair in a relaxed, judgment-free environment — and maybe share a drink with other dads while they&rsquo;re at it? No fancy salon. No YouTube rabbit holes. Just real instruction, real practice, and a good time.
            </p>
            <p>
              I&rsquo;m based right here in DuPage County, and I believe our community is full of dads who want to show up for their kids in new ways. This is one of them.
            </p>
          </div>

          <div className={styles.locationBadge}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 1C4.79 1 3 2.79 3 5C3 8.25 7 13 7 13C7 13 11 8.25 11 5C11 2.79 9.21 1 7 1ZM7 6.5C6.17 6.5 5.5 5.83 5.5 5C5.5 4.17 6.17 3.5 7 3.5C7.83 3.5 8.5 4.17 8.5 5C8.5 5.83 7.83 6.5 7 6.5Z" fill="currentColor" />
            </svg>
            DuPage County, IL
          </div>
        </div>

        {/* Right: Decorative illustration placeholder */}
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.visualCard}>
            {/* Braid pattern SVG overlay */}
            <svg className={styles.braidPattern} viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Three-strand braid representation */}
              <path d="M60 20 Q90 50 60 80 Q30 110 60 140 Q90 170 60 200 Q30 230 60 260 Q90 290 60 300" stroke="currentColor" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.6" />
              <path d="M100 20 Q70 50 100 80 Q130 110 100 140 Q70 170 100 200 Q130 230 100 260 Q70 290 100 300" stroke="currentColor" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.8" />
              <path d="M140 20 Q110 50 140 80 Q170 110 140 140 Q110 170 140 200 Q170 230 140 260 Q110 290 140 300" stroke="currentColor" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.6" />
              {/* Cross strands */}
              <path d="M60 50 Q100 65 140 50" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.4" />
              <path d="M140 110 Q100 125 60 110" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.4" />
              <path d="M60 170 Q100 185 140 170" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.4" />
              <path d="M140 230 Q100 245 60 230" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.4" />
            </svg>

            <div className={styles.visualLabel}>
              <span>Father &amp; Daughter</span>
              <span>Your photo here</span>
            </div>
          </div>

          <div className={styles.floatingTag}>
            <strong>No experience</strong>
            <span>needed</span>
          </div>
        </div>

      </div>
    </section>
  );
}
