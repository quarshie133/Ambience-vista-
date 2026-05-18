import team2Img from '../assets/team2.jpeg'
import siteImg from '../assets/site.jpeg'
import presentationImg from '../assets/presentation.jpeg'
import colorWheelImg from '../assets/color wheel painting.jpeg'
import groupImageImg from '../assets/group_image.jpeg'

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="gallery-header reveal">
        <div className="section-tag">Our Work in Practice</div>
        <h2 className="section-title">Project Highlights</h2>
        <div className="divider"></div>
        <p className="section-sub">
          A look at the care, precision, and professionalism that defines every Ambiance Vista engagement.
        </p>
      </div>
      <div className="gallery-grid">
        <div className="gallery-item tall reveal">
          <img src={team2Img} alt="Team on site" />
          <div className="gallery-overlay"><span className="gallery-label">Team in Action</span></div>
        </div>
        <div className="gallery-item reveal">
          <img src={siteImg} alt="Site assessment" />
          <div className="gallery-overlay"><span className="gallery-label">Site Assessment</span></div>
        </div>
        <div className="gallery-item reveal">
          <img src={presentationImg} alt="Training session" />
          <div className="gallery-overlay"><span className="gallery-label">Industry Training</span></div>
        </div>
        <div className="gallery-item wide reveal">
          <img src={colorWheelImg} alt="Paint texture samples — material selection advisory" />
          <div className="gallery-overlay"><span className="gallery-label">Colour Advisory</span></div>
        </div>
        <div className="gallery-item reveal">
          <img src={groupImageImg} alt="Industry group" />
          <div className="gallery-overlay"><span className="gallery-label">Community Engagement</span></div>
        </div>
      </div>
    </section>
  )
}
