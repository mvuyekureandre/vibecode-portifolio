'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaCheckCircle, FaPaperPlane } from 'react-icons/fa'
import emailjs from '@emailjs/browser'
import SectionWrapper from './SectionWrapper'

const socialLinks = [
  { href: 'https://github.com', icon: FaGithub, label: 'GitHub' },
  { href: 'https://linkedin.com', icon: FaLinkedin, label: 'LinkedIn' },
  { href: 'https://instagram.com', icon: FaInstagram, label: 'Instagram' },
  { href: 'https://wa.me/1234567890', icon: FaWhatsapp, label: 'WhatsApp' },
]

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'your_service_id'
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'your_template_id'
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'your_public_key'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const validate = () => {
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your name.')
      return false
    }
    if (!formData.email.trim()) {
      setErrorMessage('Please enter your email.')
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid email address.')
      return false
    }
    if (!formData.subject.trim()) {
      setErrorMessage('Please enter a subject.')
      return false
    }
    if (!formData.message.trim() || formData.message.length < 10) {
      setErrorMessage('Please enter a message (at least 10 characters).')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')
    if (!validate()) return

    setStatus('sending')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: 'andre@example.com',
        },
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      setStatus('error')
      setErrorMessage('Failed to send message. Please try again or contact via social links.')
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <SectionWrapper
      id="contact"
      title="Get In Touch"
      subtitle="Interested in collaboration? Send me a message."
    >
      <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold text-white mb-4">Contact Form</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-slate-400 text-sm mb-1">
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-navy-800 border border-navy-600 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                placeholder="Your name"
                aria-required="true"
                disabled={status === 'sending'}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-slate-400 text-sm mb-1">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-navy-800 border border-navy-600 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                placeholder="your@email.com"
                aria-required="true"
                disabled={status === 'sending'}
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-slate-400 text-sm mb-1">
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-navy-800 border border-navy-600 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                placeholder="What is this about?"
                aria-required="true"
                disabled={status === 'sending'}
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-slate-400 text-sm mb-1">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-navy-800 border border-navy-600 text-white placeholder-slate-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent resize-none"
                placeholder="Your message..."
                aria-required="true"
                disabled={status === 'sending'}
              />
            </div>
            {errorMessage && (
              <p className="text-red-400 text-sm">{errorMessage}</p>
            )}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 text-green-400"
              >
                <FaCheckCircle />
                <span>Message sent successfully!</span>
              </motion.div>
            )}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-navy-900 font-semibold rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? (
                <>Sending...</>
              ) : (
                <>
                  <FaPaperPlane />
                  Send Message
                </>
              )}
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold text-white mb-4">Connect</h3>
          <p className="text-slate-400 mb-6">
            Prefer social? Reach out via these platforms for quick responses.
          </p>
          <div className="flex gap-4">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-navy-800 border border-navy-600 flex items-center justify-center text-slate-400 hover:text-accent hover:border-accent/50 transition-colors"
                  aria-label={link.label}
                >
                  <Icon size={22} />
                </a>
              )
            })}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
