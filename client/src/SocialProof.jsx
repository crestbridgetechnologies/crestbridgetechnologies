export default function SocialProof({ testimonials = [], metrics = [] }) {
  if (testimonials.length === 0 && metrics.length === 0) {
    return null
  }

  return (
    <section
      className="section social-proof"
      id="testimonials"
      aria-labelledby="social-proof-title"
    >
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">Client feedback</p>
          <h2 id="social-proof-title">Trusted by the teams we build for.</h2>
        </div>

        {metrics.length > 0 && (
          <div className="metric-grid">
            {metrics.map((metric) => (
              <div className="metric" key={`${metric.value}-${metric.label}`}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        )}

        {testimonials.length > 0 && (
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <figure className="testimonial" key={`${item.name}-${item.quote}`}>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  <strong>{item.name}</strong>
                  {item.role ? <span>{item.role}</span> : null}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
