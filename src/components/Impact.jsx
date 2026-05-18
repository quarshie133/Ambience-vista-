import workshopImg from '../assets/workshop_seminar1.jpeg'
import rollerImg from '../assets/roller technique training.jpeg'
import team3Img from '../assets/Team3.jpeg'
import paintingImg from '../assets/painting.jpeg'
import image2Img from '../assets/image2.jpeg'
import siteImg from '../assets/site.jpeg'
import workshop2Img from '../assets/workshop_seminar2.jpeg'
import groupImageImg from '../assets/group_image.jpeg'
import workshop3Img from '../assets/workshop_seminar3.jpeg'

export default function Impact() {
  return (
    <section id="impact">
      <div className="impact-grid">
        <div className="impact-left reveal">
          <h2 className="section-title">Impact &amp; Industry Contribution</h2>
          <h3 className="section-sub-heading">Beyond the Project. Building the Industry.</h3>
          <div className="divider"></div>
          <p className="section-sub">
            Beyond our project work, we are committed to contributing to the growth and development of the painting and built environment industry.
          </p>
          <div className="sdg-chips">
            <span className="sdg-chip">SDG 4 — Quality Education</span>
            <span className="sdg-chip">SDG 5 — Gender Equality</span>
            <span className="sdg-chip">SDG 8 — Decent Work</span>
          </div>
          <div className="impact-img">
            <img src={workshopImg} alt="Industry training session" />
          </div>
        </div>
        <div className="impact-right reveal">
          <div className="initiative">
            <h4>Ambiance Vista Summer Internship Program</h4>
            <p>Supporting and training young women from universities in the built environment with practical, hands-on site experience to bridge the gap between academia and industry.</p>
            <span className="org-tag">Skills Development</span>
          </div>

          <div className="initiative">
            <h4>Women in Colour Initiative</h4>
            <p>Supporting skills development and creating meaningful opportunities for women in underserved communities to build livelihoods and careers in the painting trade.</p>
            <span className="org-tag">With Coral Paints</span>
          </div>

          {/* Women in Colour Gallery */}
          <div className="wic-gallery-wrap">
            <div className="wic-gallery-header">
              <span className="wic-gallery-label">Women in Colour Initiative — In Action</span>
              <p>A glimpse into the hands-on training, skill-building, and site experience at the heart of this programme.</p>
            </div>
            <div className="wic-gallery">
              <div className="wic-item wic-tall">
                <img src={rollerImg} alt="Participant rolling paint" />
                <div className="wic-caption">Hands-On Application Training</div>
              </div>
              <div className="wic-item wic-tall">
                <img src={team3Img} alt="Young woman learning to paint" />
                <div className="wic-caption">Skills in Action</div>
              </div>
              <div className="wic-item wic-tall">
                <img src={paintingImg} alt="Group of women in Coral coats" />
                <div className="wic-caption">Cohort Practice Session</div>
              </div>
              <div className="wic-item">
                <img src={image2Img} alt="Painting wall panels" />
                <div className="wic-caption">Roller Technique Training</div>
              </div>
              <div className="wic-item">
                <img src={siteImg} alt="Interior painting on site" />
                <div className="wic-caption">Live Site Execution</div>
              </div>
              <div className="wic-item">
                <img src={workshop2Img} alt="Site measurement exercise" />
                <div className="wic-caption">Site Measurement &amp; Assessment</div>
              </div>
              <div className="wic-item wic-wide">
                <img src={workshop3Img} alt="Coral Dulux training session" />
                <div className="wic-caption">Industry Partnership Training — Coral Paints × Dulux</div>
              </div>
            </div>
          </div>

          <div className="initiative">
            <h4>Industry Training &amp; Seminars</h4>
            <p>Facilitating training sessions and knowledge-sharing programs for painters and industry professionals — raising standards across the sector.</p>
            <span className="org-tag">Capacity Building</span>
          </div>

          <div className="initiative">
            <h4>Collaborations with IDDG</h4>
            <p>Supporting career guidance initiatives, student engagement programs, and exposure opportunities for young people entering the built environment space in Ghana.</p>
            <span className="org-tag">Interior Designers &amp; Decorators Ghana</span>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <img src={groupImageImg} alt="Industry group photo" style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '4px' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
