import founderImg from '../assets/founder.jpeg'

export default function Founder() {
  return (
    <section id="founder" style={{ background: 'var(--cream)', padding: '96px 5%' }}>
      <div className="founder-grid reveal">
        <div className="founder-img-wrap">
          <div className="founder-img-accent"></div>
          <img src={founderImg} alt="Mrs. Faith Ametorgoh — CEO &amp; Founder, Ambiance Vista" />
          <div className="founder-img-tag">CEO &amp; Founder</div>
        </div>
        <div className="founder-content">
          <div className="section-tag">Leadership</div>
          <h2 className="section-title">Mrs. Faith Ametorgoh</h2>
          <div className="divider"></div>
          <p className="founder-title-label">Chief Executive Officer &amp; Founder — Ambiance Vista</p>
          <p className="founder-bio">
            Faith Ametorgoh is the founder and driving force behind Ambiance Vista. With a deep conviction that painting in Ghana deserved a higher standard, she set out to build a company rooted not just in colour, but in process, professionalism, and accountability.
          </p>
          <p className="founder-bio">
            Her vision for Ambiance Vista goes beyond completing projects beautifully — it is about transforming how painting is planned, supervised, and delivered across residential, commercial, and development projects in Ghana and beyond.
          </p>
          <p className="founder-bio">
            Under her leadership, Ambiance Vista has also become a platform for industry contribution — championing the development of young women in the built environment through training programmes, internships, and collaborative initiatives with leading paint brands.
          </p>
          <div className="founder-quote">
            <span className="founder-quote-mark">&quot;</span>
            <blockquote>
              Painting should not feel chaotic or poorly managed. We are here to change that experience — one structured project at a time.
            </blockquote>
            <cite>— Faith Ametorgoh</cite>
          </div>
        </div>
      </div>
    </section>
  )
}
