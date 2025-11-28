import styles from "./CallToAction.module.css"
import Link from "next/link"

export default function CallToAction() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <h2>Join Us in Making a Difference</h2>
        <p>Your support can change lives. Donate, volunteer, or spread the word about Zara Foundation.</p>
        <div className={styles.buttons}>
          <Link href="/donate" className={styles.primaryBtn}>
            Donate Now
          </Link>
          <Link href="/contact" className={styles.secondaryBtn}>
            Get Involved
          </Link>
        </div>
      </div>
    </section>
  )
}
