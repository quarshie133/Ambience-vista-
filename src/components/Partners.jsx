export default function Partners() {
  const partners = [
    { name: 'Coral Paints', isLogo: false },
    { name: 'Dulux', isLogo: false },
    { name: 'Archxenus', isLogo: false },
    { name: 'Habikon', isLogo: false },
    { name: 'Sugru', isLogo: false },
    { name: 'Edd McCray', isLogo: false },
    { name: 'MELYAS', isLogo: false },
    { name: 'IDDG', isLogo: false },
  ]

  return (
    <section id="partners">
      <div className="partners-header reveal">
        <div className="section-tag" style={{ justifyContent: 'center' }}>
          Partners &amp; Collaborations
        </div>
        <h2 className="section-title" style={{ textAlign: 'center' }}>
          Trusted Industry Relationships
        </h2>
      </div>
      <div className="partners-grid reveal">
        {partners.map((p) => (
          <div key={p.name} className="partner-badge">
            <span>{p.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
