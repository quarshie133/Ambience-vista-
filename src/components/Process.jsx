export default function Process() {
  const steps = [
    { num: '01', title: 'Site Assessment & Diagnosis', desc: 'Comprehensive evaluation of surfaces, conditions, and requirements' },
    { num: '02', title: 'Client Requirement Review', desc: 'Understanding goals, preferences, timeline, and budget constraints' },
    { num: '03', title: 'Surface Preparation', desc: 'Scraping, sanding, patching, damp treatment, and priming' },
    { num: '04', title: 'Material Selection & Quality Checks', desc: 'Right products for each surface and condition verified' },
    { num: '05', title: 'Execution & Supervision', desc: 'Coat-by-coat application with on-site oversight at every stage' },
    { num: '06', title: 'Inspection & Handover', desc: 'Final quality review, touch-ups, and formal project completion' },
  ]

  return (
    <section id="process">
      <div className="process-header reveal">
        <div className="section-tag" style={{ justifyContent: 'center', color: 'var(--orange-light)' }}>
          Our Quality Process
        </div>
        <h2 className="section-title" style={{ color: '#fff' }}>
          A Structured Path to Every Great Finish
        </h2>
        <div className="divider" style={{ margin: '1.5rem auto' }}></div>
        <p className="section-sub" style={{ margin: '0 auto', textAlign: 'center' }}>
          We follow a structured process to ensure consistency, quality, and better outcomes on every project.
        </p>
      </div>
      <div className="process-steps">
        {steps.map((step) => (
          <div key={step.num} className="process-step reveal">
            <div className="step-num">{step.num}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
