import styles from "./HeroBanner.module.css"
import Link from "next/link"

export default function HeroBanner() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>Serving Humanity With Compassion</h1>
        <p className={styles.heroSubtitle}>
          Zara Foundation is dedicated to empowering the elderly, protecting cows, and supporting students in their
          academic journey.
        </p>
        <div className={styles.ctaButtons}>
          <Link href="/donate" className={styles.primaryBtn}>
            Donate Now
          </Link>
          <Link href="/about" className={styles.secondaryBtn}>
            Learn More
          </Link>
        </div>
      </div>
      <div className={styles.heroImage}>
        <img src="/old-age-home-community-care-compassion.jpg" alt="Zara Foundation Community Service" />
      </div>
    </section>
  )
}
