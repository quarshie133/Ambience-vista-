import roomImg from '../assets/room.jpeg'
import buildingImg from '../assets/building.jpeg'
import beforeAfterImg from '../assets/before_after image.jpeg'

export default function Services() {
  return (
    <section id="services">
      <div className="services-intro">
        <div className="reveal">
          <div className="section-tag">Our Services</div>
          <h2 className="section-title">Structured Painting Solutions for Every Project Type</h2>
          <div className="divider"></div>
        </div>
        <div className="reveal">
          <p className="section-sub">
            At Ambiance Vista, we provide structured painting solutions designed to improve outcomes, reduce uncertainty, and deliver quality finishes through proper planning, preparation, and execution.
          </p>
        </div>
      </div>
      <div className="services-grid">
        <div className="service-card reveal">
          <div className="service-num">01</div>
          <h3>Paint Advisory &amp; Procurement Support</h3>
          <p>Site measurements, surface assessments, paint system recommendations, application procedures, quantity estimation, and procurement support. Available as part of full projects or as a standalone service.</p>
          <span className="service-tag">Advisory</span>
        </div>

        <div className="service-card reveal service-card--has-image">
          <div className="service-num">02</div>
          <h3>Residential Painting</h3>
          <p>Interior and exterior painting for homes, apartments, and private residences. Our focus on preparation and clean execution ensures lasting, high-quality finishes tailored to your living environment.</p>
          <span className="service-tag">Residential</span>
          <div className="service-card-img-wrap">
            <img src={buildingImg} alt="Residential exterior painting — completed townhouses with crisp grey and white finish" />
            <div className="service-card-img-overlay">
              <span className="service-img-label">Exterior Residential Project</span>
            </div>
          </div>
        </div>

        <div className="service-card reveal service-card--has-image">
          <div className="service-num">03</div>
          <h3>Commercial Painting</h3>
          <p>Painting solutions for offices, retail spaces, and hospitality environments. Managed execution with minimal disruption to operations and strict adherence to project timelines.</p>
          <span className="service-tag">Commercial</span>
          <div className="service-card-img-wrap">
            <img src={roomImg} alt="Commercial interior painting setup — ladder, tools and drop cloths on site" />
            <div className="service-card-img-overlay">
              <span className="service-img-label">Commercial Interior Project</span>
            </div>
          </div>
        </div>

        <div className="service-card reveal">
          <div className="service-num">04</div>
          <h3>Project-Based Painting Support</h3>
          <p>Collaborating with developers, contractors, and project managers within larger construction and renovation projects. We integrate into your workflow while maintaining our quality standards.</p>
          <span className="service-tag">Project Support</span>
        </div>

        <div className="service-card reveal service-card--has-image">
          <div className="service-num">05</div>
          <h3>Surface Preparation &amp; Finishing</h3>
          <p>Scraping, sanding, crack filling, damp treatment, and priming. This foundational work is what separates durable finishes from short-lived ones — and it is a core competency we never skip.</p>
          <span className="service-tag">Preparation</span>
          <div className="service-card-img-wrap">
            <img src={beforeAfterImg} alt="Before and after surface preparation — peeling wall vs smooth finished wall" />
            <div className="service-card-img-labels">
              <span className="img-label img-label--before">Before</span>
              <span className="img-label img-label--after">After</span>
            </div>
          </div>
        </div>

        <div className="service-card reveal">
          <div className="service-num">06</div>
          <h3>Site Assessment &amp; Paint Advisory</h3>
          <p>Early-stage professional assessments to identify surface conditions, flag problem areas, and guide decisions that prevent costly execution mistakes before a single brush is lifted.</p>
          <span className="service-tag">Assessment</span>
        </div>
      </div>
    </section>
  )
}
