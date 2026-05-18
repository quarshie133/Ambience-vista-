import siteImg from '../assets/site.jpeg'
import site2Img from '../assets/site2.jpeg'
import paintingImageImg from '../assets/painting_image.jpeg'
import image2Img from '../assets/image2.jpeg'

export default function WhyChooseUs() {
  return (
    <section id="why">
      <div className="why-header reveal">
        <div className="section-tag">Why Clients Choose Us</div>
        <h2 className="section-title">Built on Process. Delivered with Precision.</h2>
        <div className="divider"></div>
        <p className="section-sub">
          Every decision we make is rooted in structure — from first assessment to final handover.
        </p>
      </div>
      <div className="why-grid">
        <div className="why-card reveal why-card--has-images">
          <div className="why-icon">🔍</div>
          <h3>We Start with Assessment, Not Assumptions</h3>
          <p>Every project begins with a proper review of surfaces, conditions, measurements, access challenges, and project requirements before work starts.</p>
          <div className="why-card-images">
            <div className="why-card-img">
              <img src={siteImg} alt="Site assessment — team reviewing building exterior" />
              <span className="why-img-caption">On-site project assessment</span>
            </div>
            <div className="why-card-img">
              <img src={site2Img} alt="Interns measuring walls during site assessment" />
              <span className="why-img-caption">Surface measurement in progress</span>
            </div>
          </div>
        </div>

        <div className="why-card reveal why-card--has-images">
          <div className="why-icon">✨</div>
          <h3>Beautiful Finishes Begin Before the First Coat</h3>
          <p>Strong results depend on the right preparation — scraping, sanding, patching, crack treatment, damp treatment, and suitable primers where required.</p>
          <div className="why-card-images why-card-images--single">
            <div className="why-card-img">
              <img src={paintingImageImg} alt="Team applying paint coat on interior column" />
              <span className="why-img-caption">Supervised execution — interior coat application</span>
            </div>
          </div>
        </div>

        <div className="why-card reveal">
          <div className="why-icon">📋</div>
          <h3>We Value Process Control On Site</h3>
          <p>We do not leave outcomes to chance. Our work includes supervision, coat-by-coat checks, drying-time control, and site orderliness throughout.</p>
        </div>

        <div className="why-card reveal">
          <div className="why-icon">💬</div>
          <h3>We Keep Clients Informed</h3>
          <p>We believe transparency matters. We provide updates, share progress where needed, and communicate variations early — no surprises.</p>
        </div>

        <div className="why-card reveal why-card--has-images why-card--inspect">
          <div className="why-icon">✅</div>
          <h3>We Inspect Before Handover</h3>
          <p>Before completion, we check for patchiness, drips, streaks, sheen inconsistencies, and carry out all necessary touch-ups to ensure expectations are met.</p>
          <div className="why-card-images why-card-images--single">
            <div className="why-card-img">
              <img src={image2Img} alt="Supervisor on ladder inspecting wall finish before handover" />
              <span className="why-img-caption">Pre-handover inspection — ceiling &amp; wall check</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
