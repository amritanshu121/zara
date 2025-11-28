import styles from "./page.module.css"

export default function About() {
  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.container}>
          <h1>About Zara Foundation</h1>
          <p>Dedicated to compassionate service and community welfare</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className={styles.missionSection}>
        <div className={styles.container}>
          <div className={styles.missionGrid}>
            <div className={styles.missionCard}>
              <h3>🎯 Our Mission</h3>
              <p>
                To serve humanity with compassion by providing care for the elderly, protecting cows, supporting
                education, and empowering communities through various welfare programs.
              </p>
            </div>
            <div className={styles.missionCard}>
              <h3>✨ Our Vision</h3>
              <p>
                To create a society where every individual—whether elderly, student, or from an underprivileged
                background—has access to basic necessities, quality education, and dignity.
              </p>
            </div>
            <div className={styles.missionCard}>
              <h3>💚 Our Values</h3>
              <p>
                Compassion, Integrity, Transparency, Inclusivity, and Sustainability. We believe in treating every
                person with respect and dignity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Unique */}
      <section className={styles.uniqueSection}>
        <div className={styles.container}>
          <h2>Why Choose Zara Foundation?</h2>
          <div className={styles.uniquePoints}>
            <div className={styles.point}>
              <div className={styles.pointIcon}>✓</div>
              <h4>Holistic Approach</h4>
              <p>
                We address multiple social issues simultaneously—elderly care, animal welfare, education, and community
                support.
              </p>
            </div>
            <div className={styles.point}>
              <div className={styles.pointIcon}>✓</div>
              <h4>Transparency & Accountability</h4>
              <p>
                Every donation is tracked and used efficiently. We maintain full transparency in our operations and fund
                utilization.
              </p>
            </div>
            <div className={styles.point}>
              <div className={styles.pointIcon}>✓</div>
              <h4>Community Involvement</h4>
              <p>We believe in community participation. Volunteers and donors are integral to our mission.</p>
            </div>
            <div className={styles.point}>
              <div className={styles.pointIcon}>✓</div>
              <h4>Sustainable Impact</h4>
              <p>Our programs are designed for long-term sustainability and measurable impact on lives.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className={styles.goalsSection}>
        <div className={styles.container}>
          <h2>Our Future Goals</h2>
          <div className={styles.goalsGrid}>
            <div className={styles.goalCard}>
              <h4>Expand Old Age Homes</h4>
              <p>To establish more care centers across India, providing shelter to thousands more elderly people.</p>
            </div>
            <div className={styles.goalCard}>
              <h4>Cow Sanctuary Expansion</h4>
              <p>Create larger sanctuaries with better facilities, veterinary care, and breeding programs.</p>
            </div>
            <div className={styles.goalCard}>
              <h4>Education Hub</h4>
              <p>Expand our library and add digital resources, coaching centers for competitive exams.</p>
            </div>
            <div className={styles.goalCard}>
              <h4>Community Centers</h4>
              <p>Establish multipurpose community centers for skill training and social gatherings.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
