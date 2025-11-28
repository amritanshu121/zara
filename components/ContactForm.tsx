"use client"

import type React from "react"

import { useState } from "react"
import styles from "./ContactForm.module.css"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log("Contact form submitted:", formData)
    setSubmitted(true)
    setFormData({ fullName: "", email: "", phone: "", subject: "", message: "" })

    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="fullName">Full Name</label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Your name"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="phone">Phone Number</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+91-XXXXXXXXXX"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="subject">Subject</label>
        <select id="subject" name="subject" value={formData.subject} onChange={handleChange} required>
          <option value="">Select a subject</option>
          <option value="donation">I want to donate</option>
          <option value="volunteer">I want to volunteer</option>
          <option value="visit">I want to visit your facility</option>
          <option value="enquiry">General enquiry</option>
          <option value="feedback">Feedback</option>
        </select>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Your message here..."
          rows={5}
          required
        ></textarea>
      </div>

      <button type="submit" className={styles.submitBtn}>
        Send Message
      </button>

      {submitted && (
        <div className={styles.successMessage}>✓ Thank you! We've received your message and will contact you soon.</div>
      )}
    </form>
  )
}
