const services = [
  {
    number: '01',
    title: 'Websites',
    description:
      'Clear, dependable websites that introduce your work, your school or your business to the people who matter.',
  },
  {
    number: '02',
    title: 'Web Applications',
    description:
      'Browser-based tools that bring everyday processes online and keep them accessible wherever your team is.',
  },
  {
    number: '03',
    title: 'Custom Business Software',
    description:
      'Practical software shaped around the way you actually work, not the other way around.',
  },
]

const audiences = ['Schools', 'Small & medium businesses', 'Startups', 'Individuals']

function App() {
  return (
    <div id="top" className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Crestbridge Technologies — home">
            <span className="brand-logo-card">
              <img src="/logo-light.svg" alt="Crestbridge Technologies" />
            </span>
          </a>
          <nav className="site-nav" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#who-we-help">Who we help</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">ICT &amp; technology company · Owerri, Imo State</p>
              <h1 id="hero-title">
                Connecting Ideas to <span>Innovation.</span>
              </h1>
              <p className="hero-description">
                We build websites, web applications and custom business software that help our clients put
                technology to practical use.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#services">
                  Explore our services
                </a>
                <a className="button button-ghost" href="#about">
                  Meet Crestbridge
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hero-panel">
                <div className="visual-card">
                  <span className="visual-dot dot-cyan" />
                  <div>
                    <strong>Websites</strong>
                    <small>A home for your ideas</small>
                  </div>
                </div>
                <div className="visual-card">
                  <span className="visual-dot dot-teal" />
                  <div>
                    <strong>Web applications</strong>
                    <small>Useful tools, anywhere</small>
                  </div>
                </div>
                <div className="visual-card">
                  <span className="visual-dot dot-aqua" />
                  <div>
                    <strong>Business software</strong>
                    <small>Built around your workflow</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="notice" aria-label="Site status">
          <div className="container notice-inner">
            <span className="notice-badge">Placeholder</span>
            <p>This is a temporary site while the full Crestbridge Technologies website is being built.</p>
          </div>
        </aside>

        <section className="section about" id="about" aria-labelledby="about-title">
          <div className="container about-grid">
            <div className="about-copy">
              <p className="section-kicker">About us</p>
              <h2 id="about-title">Technology that works in the real world.</h2>
              <p>
                Based in Owerri, Imo State, Crestbridge Technologies helps clients turn ideas into useful
                digital products. We start by understanding what each person or organisation actually needs,
                then build a solution that fits — whether that is a website, a web application or software for
                day-to-day operations.
              </p>
              <p>
                Our goal is simple: make technology practical, accessible and genuinely useful for the people
                who rely on it.
              </p>
            </div>
            <div className="about-card">
              <span className="about-card-label">Our tagline</span>
              <strong>“Connecting Ideas to Innovation.”</strong>
              <p>We take an idea from conversation to something people can actually use.</p>
            </div>
          </div>
        </section>

        <section className="section services" id="services" aria-labelledby="services-title">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">What we do</p>
              <h2 id="services-title">Digital solutions, built to fit.</h2>
              <p>
                Three core services, each shaped around the needs of the client rather than a one-size-fits-all
                template.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section audience" id="who-we-help" aria-labelledby="audience-title">
          <div className="container audience-inner">
            <div>
              <p className="section-kicker">Who we help</p>
              <h2 id="audience-title">For people and organisations with ideas to share.</h2>
            </div>
            <ul className="chip-list">
              {audiences.map((audience) => (
                <li className="chip" key={audience}>
                  {audience}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="footer-brand" href="#top" aria-label="Back to top">
            <img src="/logo-dark.svg" alt="Crestbridge Technologies" />
          </a>
          <p>© {new Date().getFullYear()} Crestbridge Technologies · Connecting Ideas to Innovation.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
