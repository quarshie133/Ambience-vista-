import { Container } from './shared'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks'
import { useState } from 'react'

export default function Contact() {
  const revealProps = useScrollReveal({ type: 'fade-up', delay: 0.2 })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <footer id="contact" className="bg-dark text-white py-24 px-4 md:px-0 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <Container>
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Contact Info */}
          <motion.div className="space-y-8" {...revealProps}>
            <div>
              <h2 className="font-serif text-5xl font-bold mb-6 leading-tight">Get In Touch</h2>
              <p className="text-white/70 font-light mb-8 text-lg leading-relaxed">
                Have a project in mind? We'd love to hear from you. Let's discuss your
                painting needs and how we can help transform your space.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              {[
                { title: 'Address', content: 'Accra, Ghana' },
                { title: 'Phone', content: '+233 (0) 123 456 789' },
                { title: 'Email', content: 'info@ambiancevista.com' },
                { title: 'Hours', content: 'Monday - Friday: 8:00 AM - 5:00 PM\nSaturday: 9:00 AM - 2:00 PM' },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="font-serif text-lg font-bold mb-2 text-primary">{item.title}</h3>
                  <p className="text-white/70 whitespace-pre-line">{item.content}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur border border-white/20 rounded-3xl p-8 md:p-10"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {submitted && (
              <motion.div
                className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-100"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ✓ Message sent successfully! We'll be in touch soon.
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {[
                { label: 'Name', name: 'name', type: 'text', placeholder: 'Your name' },
                {
                  label: 'Email',
                  name: 'email',
                  type: 'email',
                  placeholder: 'your@email.com',
                },
                {
                  label: 'Phone',
                  name: 'phone',
                  type: 'tel',
                  placeholder: '+233 (0) 123 456 789',
                },
              ].map((field) => (
                <motion.div key={field.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <label className="block text-sm font-medium mb-3 text-white/90">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required={field.type !== 'tel'}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-primary focus:bg-white/15 transition-all"
                    placeholder={field.placeholder}
                  />
                </motion.div>
              ))}

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <label className="block text-sm font-medium mb-3 text-white/90">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-primary focus:bg-white/15 transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </motion.div>

              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-medium py-3 rounded-lg transition-all shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          className="flex justify-center gap-6 py-12 border-t border-white/10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          {['Facebook', 'Twitter', 'LinkedIn', 'Instagram'].map((social) => (
            <a
              key={social}
              href="#"
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-primary border border-white/20 hover:border-primary flex items-center justify-center transition-all"
            >
              <span className="text-sm">{social[0]}</span>
            </a>
          ))}
        </motion.div>

        {/* Footer Bottom */}
        <motion.div
          className="text-center pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-white/60 text-sm">
            © 2024 Ambiance Vista. All rights reserved. Built with excellence.
          </p>
        </motion.div>
      </Container>
    </footer>
  )
}

