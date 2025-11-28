import styles from "./page.module.css"

export default function Programs() {
  const programs = [
    {
      id: 1,
      title: "Old Age Support Program",
      titleMr: "वृद्ध समर्थन कार्यक्रम",
      icon: "👴",
      description: "Comprehensive care for elderly individuals",
      descriptionMr: "वृद्ध व्यक्तींसाठी सर्वव्यापी काळजी",
      details: [
        "Free accommodation and meals",
        "Medical care and health checkups",
        "Emotional support and counseling",
        "Recreational activities and entertainment",
        "Personal hygiene assistance",
        "24/7 trained staff support",
      ],
    },
    {
      id: 2,
      title: "Cow Welfare Program",
      titleMr: "गो कल्याण कार्यक्रम",
      icon: "🐄",
      description: "Protection and care for abandoned cows",
      descriptionMr: "सोडलेल्या गायींचे संरक्षण आणि काळजी",
      details: [
        "Rescue and rehabilitation services",
        "Veterinary health checkups",
        "Nutritious fodder and feed",
        "Clean shelter and facilities",
        "Breeding programs",
        "Community awareness campaigns",
      ],
    },
    {
      id: 3,
      title: "Student Library Program",
      titleMr: "विद्यार्थी लायब्ररी कार्यक्रम",
      icon: "📚",
      description: "Free educational resources for competitive exams",
      descriptionMr: "प्रतियोगी परीक्षांसाठी मोफत शैक्षणिक संसाधन",
      details: [
        "Extensive book collection (UPSC, MPSC, IIT, NEET)",
        "Silent study halls with AC facilities",
        "Computer and internet access",
        "Monthly seminars and guidance sessions",
        "Mock tests and practice materials",
        "Community interaction events",
      ],
    },
    {
      id: 4,
      title: "Community Welfare Program",
      titleMr: "समाज कल्याण कार्यक्रम",
      icon: "🤝",
      description: "Support for underprivileged families",
      descriptionMr: "वंचित कुटुंबांसाठी समर्थन",
      details: [
        "Food distribution drives",
        "Clothing and essentials provision",
        "Educational scholarships",
        "Healthcare awareness camps",
        "Skill development workshops",
        "Monthly relief programs",
      ],
    },
    {
      id: 5,
      title: "Health & Wellness Program",
      titleMr: "आरोग्य आणि कल्याण कार्यक्रम",
      icon: "⚕️",
      description: "Healthcare initiatives for communities",
      descriptionMr: "समाजांसाठी आरोग्य सेवा",
      details: [
        "Free medical checkup camps",
        "Vaccination drives",
        "Health education programs",
        "Medicine distribution",
        "Mental health counseling",
        "Disease prevention awareness",
      ],
    },
    {
      id: 6,
      title: "Education Support Program",
      titleMr: "शिक्षा समर्थन कार्यक्रम",
      icon: "🎓",
      description: "Empowering underprivileged students",
      descriptionMr: "वंचित विद्यार्थ्यांना सशक्त करणे",
      details: [
        "Scholarship programs",
        "School supplies provision",
        "Tuition support",
        "Career guidance counseling",
        "Digital literacy training",
        "Mentorship programs",
      ],
    },
  ]

  return (
    <div className={styles.programsPage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.container}>
          <h1>Our Programs</h1>
          <p>Zara Foundation operates multiple programs to address various social needs</p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className={styles.programsSection}>
        <div className={styles.container}>
          <div className={styles.programsGrid}>
            {programs.map((program) => (
              <div key={program.id} className={styles.programCard}>
                <div className={styles.programIcon}>{program.icon}</div>
                <h3>{program.title}</h3>
                <p className={styles.subtitle}>{program.description}</p>
                <ul className={styles.detailsList}>
                  {program.details.map((detail, index) => (
                    <li key={index}>
                      <span className={styles.bullet}>•</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <h2>Get Involved With Our Programs</h2>
          <p>
            Whether you want to donate, volunteer, or simply learn more about our initiatives, we welcome your support!
          </p>
          <div className={styles.buttons}>
            <a href="/contact" className={styles.primaryBtn}>
              Contact Us
            </a>
            <a href="/donate" className={styles.secondaryBtn}>
              Support a Program
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
