import styles from "./Footer.module.css"
import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h3>About Zara Foundation</h3>
          <p>Dedicated to serving elderly people, protecting cows, and empowering students through education.</p>
        </div>

        <div className={styles.section}>
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/programs">Programs</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
          </ul>
        </div>

        <div className={styles.section}>
          <h3>Contact Us</h3>
          <p>📞 Phone: +91-XXXXXXXXXX</p>
          <p>📧 Email: info@zarafoundation.org</p>
          <p>📍 Location: Pune, Maharashtra, India</p>
        </div>

        <div className={styles.section}>
          <h3>Follow Us</h3>
          <div className={styles.socialLinks}>
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Youtube">▶️</a>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>&copy; {currentYear} Zara Foundation. All rights reserved. | Serving Humanity With Compassion</p>

       <p style={{ marginTop: "10px", textAlign: "center" }}>
  Developed & Maintained by{" "}
  <a 
    href="https://amritanshuyadav.vercel.app"
    target="_blank"
    rel="noopener noreferrer"
    className={styles.creditLink}
  >
    Amritanshu Yadav
  </a>
</p>

      </div>
    </footer>
  )
}
