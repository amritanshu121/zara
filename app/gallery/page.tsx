"use client"

import { useState } from "react"
import styles from "./page.module.css"

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const galleryItems = [
    {
      id: 1,
      category: "elderly-care",
      title: "Daily Care Activities",
      titleMr: "दैनिक काळजी क्रियाकलाप",
      image: "/placeholder.svg?key=la45s",
      description: "Our elderly residents receiving care, meals, and social activities",
    },
    {
      id: 2,
      category: "elderly-care",
      title: "Medical Support",
      titleMr: "वैद्यकीय समर्थन",
      image: "/placeholder.svg?key=h5n64",
      description: "Regular health checkups and medical care for our residents",
    },
    {
      id: 3,
      category: "cow-shelter",
      title: "Cow Shelter",
      titleMr: "गो आश्रय",
      image: "/placeholder.svg?key=us9uo",
      description: "Our rescued cows in safe and comfortable facilities",
    },
    {
      id: 4,
      category: "cow-shelter",
      title: "Veterinary Care",
      titleMr: "पशुचिकित्सा सेवा",
      image: "/placeholder.svg?key=bpxk8",
      description: "Professional veterinary care and treatment for cows",
    },
    {
      id: 5,
      category: "library",
      title: "Study Area",
      titleMr: "अध्ययन क्षेत्र",
      image: "/placeholder.svg?key=dbx3n",
      description: "State-of-the-art library with study materials for competitive exams",
    },
    {
      id: 6,
      category: "library",
      title: "Book Collection",
      titleMr: "पुस्तक संग्रह",
      image: "/placeholder.svg?key=zr2ol",
      description: "Extensive collection of books for various competitive exams",
    },
    {
      id: 7,
      category: "community",
      title: "Food Distribution",
      titleMr: "अन्न वितरण",
      image: "/placeholder.svg?key=fkn6a",
      description: "Community food distribution and welfare programs",
    },
    {
      id: 8,
      category: "community",
      title: "Clothing Drive",
      titleMr: "कपडे अभियान",
      image: "/placeholder.svg?key=7r21y",
      description: "Distributing clothes and essentials to families in need",
    },
    {
      id: 9,
      category: "community",
      title: "Education Support",
      titleMr: "शिक्षा समर्थन",
      image: "/placeholder.svg?key=qzguo",
      description: "Supporting underprivileged students in their educational journey",
    },
  ]

  const categories = [
    { value: "all", label: "All", labelMr: "सर्व" },
    { value: "elderly-care", label: "Elderly Care", labelMr: "वृद्ध काळजी" },
    { value: "cow-shelter", label: "Cow Shelter", labelMr: "गो आश्रय" },
    { value: "library", label: "Library", labelMr: "लायब्ररी" },
    { value: "community", label: "Community", labelMr: "समाज" },
  ]

  const filteredItems =
    selectedCategory === "all" ? galleryItems : galleryItems.filter((item) => item.category === selectedCategory)

  return (
    <div className={styles.galleryPage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.container}>
          <h1>Our Gallery</h1>
          <p>Visual stories from our community service initiatives</p>
        </div>
      </section>

      {/* Filter & Gallery */}
      <section className={styles.gallerySection}>
        <div className={styles.container}>
          {/* Category Filter */}
          <div className={styles.filterContainer}>
            <div className={styles.filterButtons}>
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  className={`${styles.filterBtn} ${selectedCategory === cat.value ? styles.active : ""}`}
                  onClick={() => setSelectedCategory(cat.value)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Grid */}
          <div className={styles.galleryGrid}>
            {filteredItems.map((item) => (
              <div key={item.id} className={styles.galleryItem}>
                <div className={styles.imageContainer}>
                  <img src={item.image || "/placeholder.svg"} alt={item.title} loading="lazy" />
                  <div className={styles.overlay}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <h2>Our Community Impact</h2>
          <div className={styles.statsGrid}>
            <div className={styles.stat}>
              <h3>500+</h3>
              <p>Elderly Cared</p>
            </div>
            <div className={styles.stat}>
              <h3>200+</h3>
              <p>Cows Rescued</p>
            </div>
            <div className={styles.stat}>
              <h3>1000+</h3>
              <p>Students Supported</p>
            </div>
            <div className={styles.stat}>
              <h3>10000+</h3>
              <p>Families Helped</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
