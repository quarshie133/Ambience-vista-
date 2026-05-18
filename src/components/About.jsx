import teamImg from '../assets/team.jpeg'
import paintingImg from '../assets/painting.jpeg'

export default function About() {
  return (
    <section id="about">
      <div className="about-grid">
        <div className="about-img-stack reveal">
          <div className="about-accent"></div>
          <div className="about-img-main">
            <img src={teamImg} alt="Ambiance Vista team — site supervisors in the field" />
          </div>
          <div className="about-img-secondary">
            <img src={paintingImg} alt="Paint texture samples — material selection advisory" />
          </div>
        </div>
        <div className="about-content reveal">
          <div className="section-tag">About Ambiance Vista</div>
          <h2 className="section-title">Raising the Standard of Painting in Ghana</h2>
          <div className="divider"></div>
          <p>
            Ambiance Vista is a Ghanaian painting company committed to raising the standard of painting through proper surface preparation, quality materials, skilled execution, and close on-site supervision.
          </p>
          <p>
            We began with a simple but powerful conviction: painting should not feel chaotic, uncertain, or poorly managed. We have seen the frustrations many property owners, developers, project managers, and homeowners face — from poor supervision and weak surface preparation to inconsistent finishes and avoidable material waste.
          </p>
          <p>
            Today, Ambiance Vista exists to change that experience. We are building a painting company rooted in quality control, professionalism, accountability, and continuous improvement — trusted by clients who value proper process, durable results, and peace of mind.
          </p>
          <div className="about-stats">
            <div className="stat">
              <div className="stat-num">6</div>
              <div className="stat-label">Core Services</div>
            </div>
            <div className="stat">
              <div className="stat-num">6</div>
              <div className="stat-label">Process Steps</div>
            </div>
            <div className="stat">
              <div className="stat-num">4</div>
              <div className="stat-label">Industry Initiatives</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
