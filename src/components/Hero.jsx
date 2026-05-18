import heroImg from '../assets/hero section image.jpeg'

export default function Hero() {
  const scrollTo = (href) => {
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="hero">
      <div className="hero-left reveal">
        <div className="hero-tag">Premier Ghanaian Painting Company</div>
        <h1>
          We Help Clients Achieve Better Painting Outcomes Through{' '}
          <span>Structure, Supervision</span> &amp; Quality Control
        </h1>
        <h2>
          We don&apos;t just paint — we guide clients on what to use, how much to use, and how to achieve better results.
        </h2>
        <div className="btn-group">
          <a href="#contact" className="btn-primary" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }}>
            Request a Site Assessment
          </a>
          <a href="#services" className="btn-secondary" onClick={(e) => { e.preventDefault(); scrollTo('#services') }}>
            View Our Services
          </a>
        </div>
      </div>
      <div className="hero-right reveal">
        <div className="hero-img-wrap">
          <img src={heroImg} alt="Paint rollers applying vibrant colour — Ambiance Vista" />
          <div className="hero-badge">
            <span className="num">100%</span>
            <span className="label">Quality Controlled</span>
          </div>
          <div className="hero-accent-line"></div>
        </div>
      </div>
    </section>
  )
}
