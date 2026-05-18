import { useState } from 'react'
import logoImg from '../assets/logo.png'
import { FaLinkedin, FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    alert('Thank you! We will be in touch shortly.')
    setForm({ name: '', email: '', type: '', message: '' })
  }

  return (
    <footer id="contact">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo-text">
            <img src={logoImg} alt="Ambiance Vista" className="nav-logo-img" />

          </div>
          <p>
            Ambiance Vista is a Ghanaian painting company committed to raising the standard of painting through proper surface preparation, quality materials, skilled execution, and close on-site supervision.
          </p>
          <div className="social-links">
            <a href="#" className="social-link" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="#" className="social-link" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" className="social-link" aria-label="Facebook"><FaFacebook /></a>
            <a href="#" className="social-link" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>

        <div className="footer-nav">
          <h5>Quick Links</h5>
          <ul>
            {[
              ['About Us', '#about'],
              ['Our Services', '#services'],
              ['Our Process', '#process'],
              ['Project Highlights', '#gallery'],
              ['Impact &amp; Initiatives', '#impact'],
              ['Partners', '#partners'],
              ['Contact', '#contact'],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} dangerouslySetInnerHTML={{ __html: label }} />
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact">
          <h5>Get In Touch</h5>
          <div className="contact-info">
            <p>📍 Accra, Ghana</p>
            <p>📞 +233 XXX XXX XXXX</p>
            <p>✉️ hello@ambiancevista.com</p>
          </div>
          <div className="contact-form">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
            />
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="" disabled>Project Type</option>
              <option>Residential Painting</option>
              <option>Commercial Painting</option>
              <option>Site Assessment</option>
              <option>Paint Advisory</option>
              <option>Surface Preparation</option>
              <option>Project-Based Support</option>
            </select>
            <textarea
              name="message"
              placeholder="Tell us about your project..."
              value={form.message}
              onChange={handleChange}
            />
            <button type="button" onClick={handleSubmit}>Send Message →</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Ambiance Vista. All rights reserved.</p>
        <p>Structured. Supervised. Quality Controlled.</p>
      </div>
    </footer>
  )
}
