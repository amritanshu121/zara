import styles from "./ServiceCards.module.css"

export default function ServiceCards() {
  const services = [
    {
      id: 1,
      title: "Old Age Home Care",
      titleMr: "वृद्ध आश्रय",
      description:
        "Providing comfortable shelter, nutritious food, medical care, and emotional support to elderly people in need.",
      descriptionMr: "वृद्ध लोकांना आरामदायक आश्रय, पौष्टिक भोजन, वैद्यकीय सेवा आणि भावनात्मक समर्थन प्रदान करणे।",
      image: "/placeholder.svg?key=h7kw3",
      icon: "👴",
    },
    {
      id: 2,
      title: "Cow Shelter (Gau-Seva)",
      titleMr: "गो आश्रय",
      description:
        "Rescuing abandoned cows, providing healthcare, nutritious food, and a safe haven for these gentle creatures.",
      descriptionMr: "सोडलेले गायींचे उद्धार, वैद्यकीय सेवा, पौष्टिक भोजन आणि सुरक्षित आश्रय प्रदान करणे।",
      image: "/placeholder.svg?key=22i6q",
      icon: "🐄",
    },
    {
      id: 3,
      title: "Library for Students",
      titleMr: "विद्यार्थ्यांचा लायब्ररी",
      description:
        "Free library with extensive study materials for students preparing for competitive exams like UPSC, MPSC, and more.",
      descriptionMr: "UPSC, MPSC आणि इतर प्रतियोगी परीक्षांची तयारी करणाऱ्या विद्यार्थ्यांसाठी मोफत लायब्ररी।",
      image: "/placeholder.svg?key=lytw8",
      icon: "📚",
    },
    {
      id: 4,
      title: "Community Welfare",
      titleMr: "समाज कल्याण",
      description: "Distributing food, clothes, and educational support to underprivileged families and communities.",
      descriptionMr: "वंचित कुटुंब आणि समाजांना भोजन, कपडे आणि शैक्षणिक समर्थन वितरित करणे।",
      image: "/placeholder.svg?key=t8kvp",
      icon: "🤝",
    },
  ]

  return (
    <section className={styles.servicesSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2>Our Services</h2>
          <p>Zara Foundation focuses on four main pillars of community service</p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <div key={service.id} className={styles.serviceCard}>
              <div className={styles.cardIcon}>{service.icon}</div>
              <img src={service.image || "/placeholder.svg"} alt={service.title} className={styles.cardImage} />
              <div className={styles.cardContent}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
