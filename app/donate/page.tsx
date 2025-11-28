import styles from "./page.module.css"
import DonateForm from "@/components/DonateForm"

export default function Donate() {
  return (
    <div className={styles.donatePage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.container}>
          <h1>Support Our Mission</h1>
          <p>Your generous contribution can transform lives and bring hope to our community</p>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.donateSection}>
        <div className={styles.container}>
          <div className={styles.donateGrid}>
            {/* Left Side - Why Donate */}
            <div className={styles.whyDonate}>
              <h2>Why Your Support Matters</h2>
              <div className={styles.impactCards}>
                <div className={styles.impactCard}>
                  <h4>Old Age Care</h4>
                  <p>Your donation ensures meals, medicines, and comfort for elderly people in need.</p>
                </div>
                <div className={styles.impactCard}>
                  <h4>Cow Welfare</h4>
                  <p>Help us rescue and care for abandoned cows with veterinary support and nutrition.</p>
                </div>
                <div className={styles.impactCard}>
                  <h4>Education</h4>
                  <p>Support underprivileged students in their pursuit of competitive exams and careers.</p>
                </div>
                <div className={styles.impactCard}>
                  <h4>Community Welfare</h4>
                  <p>Reach out to families in need with food, clothing, and educational support.</p>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className={styles.donateForm}>
              <h2>Connect With Us for Donation</h2>
              <p className={styles.intro}>
                We appreciate your support! To discuss your donation and how you can help, please reach out to us
                directly:
              </p>
              <DonateForm />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className={styles.contactInfo}>
        <div className={styles.container}>
          <h2>Direct Contact Details</h2>
          <div className={styles.contactCards}>
            <div className={styles.contactCard}>
              <div className={styles.icon}>📞</div>
              <h4>Phone</h4>
              <p>+91-XXXXXXXXXX</p>
              <p className={styles.timing}>Mon-Sat: 10 AM - 6 PM</p>
            </div>
            <div className={styles.contactCard}>
              <div className={styles.icon}>📧</div>
              <h4>Email</h4>
              <p>info@zarafoundation.org</p>
              <p className={styles.timing}>Response within 24 hours</p>
            </div>
            <div className={styles.contactCard}>
              <div className={styles.icon}>📍</div>
              <h4>Visit Us</h4>
              <p>Zara Foundation Office</p>
              <p className={styles.timing}>Pune, Maharashtra, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Methods */}
      <section className={styles.methodsSection}>
        <div className={styles.container}>
          <h2>Different Ways to Support</h2>
          <div className={styles.methodsGrid}>
            <div className={styles.method}>
              <h4>🎁 Financial Donation</h4>
              <p>Contribute funds directly to support our programs and initiatives.</p>
            </div>
            <div className={styles.method}>
              <h4>📚 Book Donation</h4>
              <p>Donate books and study materials for our free library program.</p>
            </div>
            <div className={styles.method}>
              <h4>🍲 Food Donation</h4>
              <p>Provide meals and groceries for elderly care and community welfare.</p>
            </div>
            <div className={styles.method}>
              <h4>👕 Clothes Donation</h4>
              <p>Donate clothing and daily essentials for underprivileged families.</p>
            </div>
            <div className={styles.method}>
              <h4>🤝 Volunteering</h4>
              <p>Contribute your time and skills to support our community initiatives.</p>
            </div>
            <div className={styles.method}>
              <h4>🔗 Spread Awareness</h4>
              <p>Share our mission with others and help us reach more people in need.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
