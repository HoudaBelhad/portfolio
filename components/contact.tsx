'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Github, Send } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '@/components/language-provider'

export function Contact() {
  const { locale } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const text = {
    en: {
      sectionTitle: 'Get In Touch',
      subtitle: 'Feel free to reach out for collaborations or just a friendly hello',
      contactInfo: 'Contact Information',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      locationValue: 'Temara, Morocco',
      follow: 'Follow Me',
      sendMessage: 'Send Message',
      name: 'Name',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'your@email.com',
      message: 'Message',
      messagePlaceholder: 'Your message here...',
      sending: 'Sending...',
      sent: 'Message sent successfully!',
      fallbackError: 'Failed to send message. Please try again or email me directly.',
      footerBuilt: 'Built with',
      footerBy: 'on Linux by Houda Belhad',
      footerThanks: 'Thanks for visiting!',
    },
    fr: {
      sectionTitle: 'Contact',
      subtitle: 'N hesitez pas a me contacter pour une collaboration ou simplement pour dire bonjour',
      contactInfo: 'Informations de Contact',
      email: 'Email',
      phone: 'Telephone',
      location: 'Localisation',
      locationValue: 'Temara, Maroc',
      follow: 'Suivez-moi',
      sendMessage: 'Envoyer un Message',
      name: 'Nom',
      namePlaceholder: 'Votre nom',
      emailPlaceholder: 'votre@email.com',
      message: 'Message',
      messagePlaceholder: 'Votre message...',
      sending: 'Envoi en cours...',
      sent: 'Message envoye avec succes!',
      fallbackError: 'Echec de l envoi. Veuillez reessayer ou m envoyer un email directement.',
      footerBuilt: 'Cree avec',
      footerBy: 'sur Linux par Houda Belhad',
      footerThanks: 'Merci pour votre visite!',
    },
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string; details?: string }
        const serverMessage = payload.details || payload.error || 'Unable to send message'
        throw new Error(serverMessage)
      }

      setSubmitted(true)
      setFormData({ name: '', email: '', message: '', website: '' })
      setTimeout(() => setSubmitted(false), 3000)
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message)
      } else {
        setErrorMessage(text[locale].fallbackError)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="contact" className="py-20 section-base transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="visible"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="mb-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-[#00ff9d]">$</span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#e0e0e0]">{text[locale].sectionTitle}</h2>
            </div>
            <div className="h-1 w-32 bg-gradient-to-r from-[#00ff9d] via-[#00d9ff] to-[#cc00ff] mx-auto"></div>
            <p className="text-[#a0a0a0] mt-4 max-w-2xl mx-auto">
              {text[locale].subtitle}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold text-[#e0e0e0] mb-8 flex items-center gap-2">
                <span className="text-[#00ff9d]">→</span>
                {text[locale].contactInfo}
              </h3>

              {/* Email */}
              <div className="glass p-6 rounded-lg border border-[#00ff9d]/20 hover:border-[#00ff9d]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#00ff9d]/10 group">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-[#00ff9d] mt-1" />
                  <div>
                    <h4 className="text-lg font-bold text-[#e0e0e0] mb-1">{text[locale].email}</h4>
                    <a
                      href="mailto:houda.belhad6@gmail.com"
                      className="text-[#00d9ff] hover:text-[#00ff9d] transition-colors break-all"
                    >
                      houda.belhad6@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="glass p-6 rounded-lg border border-[#00d9ff]/20 hover:border-[#00d9ff]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#00d9ff]/10 group">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-[#00d9ff] mt-1" />
                  <div>
                    <h4 className="text-lg font-bold text-[#e0e0e0] mb-1">{text[locale].phone}</h4>
                    <a
                      href="tel:+212682991096"
                      className="text-[#00ff9d] hover:text-[#00d9ff] transition-colors"
                    >
                      +212 682 991 096
                    </a>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="glass p-6 rounded-lg border border-[#cc00ff]/20 hover:border-[#cc00ff]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#cc00ff]/10 group">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-[#cc00ff] mt-1" />
                  <div>
                    <h4 className="text-lg font-bold text-[#e0e0e0] mb-1">{text[locale].location}</h4>
                    <p className="text-[#a0a0a0]">{text[locale].locationValue}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-4">
                <h4 className="text-lg font-bold text-[#e0e0e0] mb-4 flex items-center gap-2">
                  <span className="text-[#00ff9d]">→</span>
                  {text[locale].follow}
                </h4>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/HoudaBelhad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 glass rounded-lg border border-[#00ff9d]/20 hover:border-[#00ff9d]/50 hover:shadow-lg hover:shadow-[#00ff9d]/20 transition-all duration-300"
                  >
                    <Github size={24} className="text-[#00ff9d]" />
                  </a>
                  <a
                    href="https://linkedin.com/in/houda-belhad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 glass rounded-lg border border-[#00d9ff]/20 hover:border-[#00d9ff]/50 hover:shadow-lg hover:shadow-[#00d9ff]/20 transition-all duration-300"
                  >
                    <Linkedin size={24} className="text-[#00d9ff]" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <form onSubmit={handleSubmit} className="glass p-8 rounded-lg border border-[#00d9ff]/20 hover:border-[#00d9ff]/40 transition-all duration-300 space-y-6">
                <h3 className="text-2xl font-bold text-[#e0e0e0] mb-6 flex items-center gap-2">
                  <span className="text-[#00ff9d]">→</span>
                  {text[locale].sendMessage}
                </h3>

                {/* Name Field */}
                <div>
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />
                  <label className="block text-sm font-medium text-[#e0e0e0] mb-2">
                    {text[locale].name}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-[#e0e0e0] placeholder-[#a0a0a0] focus:outline-none focus:border-[#00ff9d] focus:ring-1 focus:ring-[#00ff9d]/50 transition-all duration-300"
                    placeholder={text[locale].namePlaceholder}
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-[#e0e0e0] mb-2">
                    {text[locale].email}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-[#e0e0e0] placeholder-[#a0a0a0] focus:outline-none focus:border-[#00d9ff] focus:ring-1 focus:ring-[#00d9ff]/50 transition-all duration-300"
                    placeholder={text[locale].emailPlaceholder}
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-sm font-medium text-[#e0e0e0] mb-2">
                    {text[locale].message}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-[#e0e0e0] placeholder-[#a0a0a0] focus:outline-none focus:border-[#cc00ff] focus:ring-1 focus:ring-[#cc00ff]/50 transition-all duration-300 resize-none"
                    placeholder={text[locale].messagePlaceholder}
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 bg-[#00ff9d] text-[#0a0a0a] font-bold rounded-lg hover:shadow-lg hover:shadow-[#00ff9d]/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                  {isSubmitting ? text[locale].sending : text[locale].sendMessage}
                </button>

                {errorMessage && (
                  <div className="p-4 rounded-lg bg-[#ff3b3b]/20 border border-[#ff3b3b]/40 text-[#ff8f8f] text-sm text-center">
                    {errorMessage}
                  </div>
                )}

                {/* Success Message */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-lg bg-[#00ff9d]/20 border border-[#00ff9d]/50 text-[#00ff9d] text-sm text-center"
                  >
                    ✓ {text[locale].sent}
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="mt-20 pt-8 border-t border-[#2a2a2a] text-center text-[#a0a0a0]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="flex items-center justify-center gap-2 text-sm">
            {text[locale].footerBuilt}
            <span className="text-[#cc00ff]">♥</span>
            {text[locale].footerBy} © 2025
          </p>
          <p className="text-xs mt-2">
            <span className="text-[#00ff9d]">$</span> echo "{text[locale].footerThanks}"
          </p>
        </div>
      </motion.footer>
    </section>
  )
}
