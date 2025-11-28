import styles from "./Impact.module.css"

export default function Impact() {
  const stats = [
    { number: "500+", label: "Elderly Cared", labelMr: "वृद्धांची काळजी" },
    { number: "200+", label: "Cows Protected", labelMr: "गायी संरक्षित" },
    { number: "1000+", label: "Students Supported", labelMr: "विद्यार्थ्यांना समर्थन" },
    { number: "10000+", label: "Families Helped", labelMr: "कुटुंबांना मदत" },
  ]

  return (
    <section className={styles.impactSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>Our Impact</h2>
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statCard}>
              <div className={styles.number}>{stat.number}</div>
              <div className={styles.label}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
