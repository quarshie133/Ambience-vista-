import { useState, useEffect } from 'react'
import logoImg from '../assets/logo.png'
import './Navigation.css'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Impact', href: '#impact' },
  ]

  const scrollTo = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setIsMobileMenuOpen(false)
  }

  return (
    <nav id="navbar" className={isScrolled ? 'scrolled' : ''}>
      <div className="nav-logo">
        <img src={logoImg} alt="Ambiance Vista" className="nav-logo-img" />
      </div>
      <ul className="nav-links">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={(e) => scrollTo(e, link.href)}>
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <a href="#contact" className="nav-cta" onClick={(e) => scrollTo(e, '#contact')}>
            Get Assessment
          </a>
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="nav-hamburger"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
      >
        <span className={isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''} />
        <span className={isMobileMenuOpen ? 'opacity-0' : ''} />
        <span className={isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''} />
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="nav-mobile-menu">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => scrollTo(e, link.href)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="nav-cta" onClick={(e) => scrollTo(e, '#contact')}>
            Get Assessment
          </a>
        </div>
      )}
    </nav>
  )
}
