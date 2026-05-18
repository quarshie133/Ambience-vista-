export default function CTA() {
  const scrollTo = (href) => {
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="cta">
      <div className="cta-content reveal">
        <h2>Ready for a Seamless, Professional Painting Experience?</h2>
        <p>Get a structured evaluation of your project needs today. No assumptions. No guesswork. Just process.</p>
        <a
          href="#contact"
          className="btn-white"
          onClick={(e) => { e.preventDefault(); scrollTo('#contact') }}
        >
          Request Your Site Assessment Now
        </a>
      </div>
    </section>
  )
}
