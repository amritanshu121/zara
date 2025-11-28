import styles from "./page.module.css"
import ContactForm from "@/components/ContactForm"

export default function Contact() {
  return (
    <div className={styles.contactPage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.container}>
          <h1>Get In Touch</h1>
          <p>We're here to answer your questions and help you get involved</p>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.contactGrid}>
            {/* Contact Info */}
            <div className={styles.contactInfo}>
              <h2>Contact Information</h2>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>📍</div>
                <div>
                  <h4>Address</h4>
                  <p>
                    Zara Foundation Office
                    <br />
                    Pune, Maharashtra 411001
                    <br />
                    India
                  </p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>📞</div>
                <div>
                  <h4>Phone</h4>
                  <p>
                    +91-XXXXXXXXXX
                    <br />
                    Mon-Sat: 10 AM - 6 PM
                  </p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>📧</div>
                <div>
                  <h4>Email</h4>
                  <p>
                    info@zarafoundation.org
                    <br />
                    support@zarafoundation.org
                  </p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>🌐</div>
                <div>
                  <h4>Follow Us</h4>
                  <p>Facebook | Instagram | Twitter</p>
                </div>
              </div>

              <div className={styles.mapContainer}>
                <iframe
                  width="100%"
                  height="300"
                  style={{ borderRadius: "8px", border: "none" }}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.2169885849373!2d73.8567!3d18.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b9c1c1c1c1c1%3A0x1234567890abcdef!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className={styles.formSection}>
              <h2>Send Us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <div className={styles.container}>
          <h2>Frequently Asked Questions</h2>
          <div className={styles.faqGrid}>
            <div className={styles.faqItem}>
              <h4>How can I volunteer?</h4>
              <p>
                Contact us directly through the form above or call us at +91-XXXXXXXXXX. We'd love to have you join our
                team!
              </p>
            </div>
            <div className={styles.faqItem}>
              <h4>Is my donation secure?</h4>
              <p>
                We ensure complete transparency and secure handling of all donations. Your details are protected with
                us.
              </p>
            </div>
            <div className={styles.faqItem}>
              <h4>Can I visit your facilities?</h4>
              <p>
                Yes! We welcome visitors. Please contact us to schedule a visit to our old age home, cow shelter, or
                library.
              </p>
            </div>
            <div className={styles.faqItem}>
              <h4>How is the organization funded?</h4>
              <p>
                Zara Foundation is primarily funded through donations from individuals and organizations who share our
                vision.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
