"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import styles from "./Header.module.css"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [language, setLanguage] = useState("en")

  useEffect(() => {
    // Initialize Google Translate
    const script = document.createElement("script")
    script.async = true
    script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    document.head.appendChild(script)

    // @ts-ignore
    window.googleTranslateElementInit = () => {
      // @ts-ignore
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,mr",
         
        },
        "google_translate_element",
      )
    }
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const navItems = [
    { label: "Home", href: "/", labelMr: "होम" },
    { label: "About", href: "/about", labelMr: "आमच्याबद्दल" },
    { label: "Programs", href: "/programs", labelMr: "कार्यक्रम" },
    { label: "Gallery", href: "/gallery", labelMr: "गॅलरी" },
    { label: "Donate", href: "/donate", labelMr: "दान करा" },
    { label: "Contact", href: "/contact", labelMr: "संपर्क" },
  ]

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <div className={styles.logoText}>
            <h1>🌱 ZARA Foundation</h1>
            <p className={styles.tagline}>Serving Humanity With Compassion</p>
          </div>
        </div>

        <div className={styles.headerRight}>
          <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ""}`}>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={styles.navLink} onClick={() => setIsMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.translateContainer}>
            <div id="google_translate_element"></div>
          </div>

          <button className={styles.menuToggle} onClick={toggleMenu} aria-label="Toggle menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}
