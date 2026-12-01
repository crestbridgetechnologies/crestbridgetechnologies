import { useEffect, useState } from 'react'

const services = [
  {
    number: '01',
    title: 'Websites',
    description:
      'Professional, fast and easy-to-manage websites that give schools, businesses and organisations a clear presence online.',
  },
  {
    number: '02',
    title: 'Web Applications',
    description:
      'Secure browser-based platforms for admissions, results, payments, bookings and the day-to-day work that happens behind the scenes.',
  },
  {
    number: '03',
    title: 'Custom Business Software',
    description:
      'Tailored systems built around your processes, from role-based dashboards and reporting to data tools and integrations.',
  },
]

const audiences = ['Schools', 'Small and medium businesses', 'Startups', 'Individuals']

const projects = [
  {
    number: '01',
    title: 'Sherman Nagel Result Portal',
    description:
      'Role-based result management for teachers, administrators, students and guardians. Score entry, publishing, analytics, scratch-card PINs, CSV exports and QR-verifiable results in one secure platform.',
    stack: 'React - Node.js - Supabase - Cloudflare',
    href: 'https://portal.shermannagel.sch.ng',
    linkText: 'Visit live portal',
  },
  {
    number: '02',
    title: 'Sherman Nagel CBT Portal',
    description:
      'Computer-based testing for entrance aptitude exams. Candidates sign in with an Exam ID and PIN, take timed papers and receive published results, while administrators manage questions, schedules and flags.',
    stack: 'React - Node.js - Supabase - Cloudflare',
    href: 'https://cbt.shermannagel.sch.ng',
    linkText: 'Visit live portal',
  },
]

const faqs = [
  {
    question: 'What kind of projects do you take on?',
    answer:
      'Websites, web applications and custom business software. If your need sits somewhere in between, we are happy to talk it through.',
  },
  {
    question: 'Do you work with schools?',
    answer:
      'Yes. We have built production result and computer-based testing portals for schools, including role-based access, secure PINs and result verification.',
  },
  {
    question: 'How does a project start?',
    answer:
      'We begin with a short conversation about the goal, the people who will use the system and the outcome you need. From there we agree scope and build in stages.',
  },
  {
    question: 'Where are you based?',
    answer: 'Owerri, Imo State, Nigeria. We work with clients remotely as well as locally.',
  },
  {
    question: 'How do I get in touch?',
    answer:
      'Email geraldmathewdev@gmail.com with a short note about what you need and we will take it from there.',
  },
]

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  )
}

function getInitialTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('crestbridge-theme', theme)
    } catch {
      // Storage may be unavailable (e.g. private browsing); the toggle still works.
    }
  }, [theme])

  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <div id="top" className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Crestbridge Technologies - home">
            <span className="brand-logo-card">
              <img className="logo-light" src="/logo-light.svg" alt="Crestbridge Technologies" />
              <img className="logo-dark" src="/logo-dark.svg" alt="" aria-hidden="true" />
            </span>
          </a>
          <div className="header-actions">
            <nav className="site-nav" aria-label="Primary">
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#work">Work</a>
              <a href="#faq">FAQ</a>
              <a href="#contact">Contact</a>
            </nav>
            <button
              className="theme-toggle"
              type="button"
              onClick={() => setTheme(nextTheme)}
              aria-label={`Switch to ${nextTheme} mode`}
              title={`Switch to ${nextTheme} mode`}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">ICT &amp; technology company - Owerri, Imo State</p>
              <h1 id="hero-title">
                Connecting Ideas to <span>Innovation.</span>
              </h1>
              <p className="hero-description">
                Crestbridge Technologies designs and builds websites, web applications and business software
                for schools, growing businesses, startups and individuals. We work closely with every client to
                turn a clear idea into a product people can use every day.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="mailto:geraldmathewdev@gmail.com?subject=Project%20enquiry">
                  Start a project
                </a>
                <a className="button button-ghost" href="#work">
                  See our work
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hero-panel">
                <div className="visual-card">
                  <span className="visual-dot dot-cyan" />
                  <div>
                    <strong>Websites</strong>
                    <small>A clear presence online</small>
                  </div>
                </div>
                <div className="visual-card">
                  <span className="visual-dot dot-teal" />
                  <div>
                    <strong>Web applications</strong>
                    <small>Built for real workflows</small>
                  </div>
                </div>
                <div className="visual-card">
                  <span className="visual-dot dot-aqua" />
                  <div>
                    <strong>Business software</strong>
                    <small>Secure from the start</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section about" id="about" aria-labelledby="about-title">
          <div className="container about-grid">
            <div className="about-copy">
              <p className="section-kicker">About us</p>
              <h2 id="about-title">Technology that works in the real world.</h2>
              <p>
                Based in Owerri, Imo State, Crestbridge Technologies works across public-facing websites,
                internal web applications and custom software. Our focus is on solving the actual problems our
                clients face, not adding another layer of complexity.
              </p>
              <p>
                Every engagement starts with understanding the workflow, the people involved and the outcome
                they need. From there we design, build and refine a solution that fits, then support it as it
                grows.
              </p>
            </div>
            <div className="about-card">
              <span className="about-card-label">Our tagline</span>
              <strong>Connecting Ideas to Innovation.</strong>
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

        <section className="section work" id="work" aria-labelledby="work-title">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">Featured work</p>
              <h2 id="work-title">Real systems, built for real organisations.</h2>
              <p>A selection of production platforms delivered for Sherman Nagel schools.</p>
            </div>
            <div className="work-grid">
              {projects.map((project) => (
                <article className="work-card" key={project.number}>
                  <span className="service-number">{project.number}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <span className="work-stack">{project.stack}</span>
                  <a className="work-link" href={project.href} target="_blank" rel="noopener noreferrer">
                    {project.linkText} <span aria-hidden="true">→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section owner" id="owner" aria-labelledby="owner-title">
          <div className="container owner-grid">
            <div>
              <p className="section-kicker">About the owner</p>
              <h2 id="owner-title">Built by Gerald Mathew.</h2>
            </div>
            <div>
              <p>
                Gerald leads the technical work at Crestbridge Technologies, bringing hands-on experience
                across web interfaces, backend services and secure school systems. His broader portfolio
                includes production platforms, open-source tooling and systems projects.
              </p>
              <a className="text-link" href="https://gerald-mathew.me" target="_blank" rel="noopener noreferrer">
                View portfolio <span aria-hidden="true">→</span>
              </a>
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

        <section className="section faq" id="faq" aria-labelledby="faq-title">
          <div className="container faq-grid">
            <div className="section-heading">
              <p className="section-kicker">FAQ</p>
              <h2 id="faq-title">Good questions, clear answers.</h2>
              <p>Still wondering about something? Send a message and we will help.</p>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">Contact</p>
              <h2 id="contact-title">Let's turn an idea into something useful.</h2>
              <p>Reach out about websites, web applications or business software.</p>
            </div>
            <div className="contact-grid">
              <a className="contact-card" href="mailto:geraldmathewdev@gmail.com">
                <span className="contact-label">Email</span>
                <strong>geraldmathewdev@gmail.com</strong>
                <span className="contact-action">Send an email →</span>
              </a>
              <a
                className="contact-card"
                href="https://gerald-mathew.me"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-label">Owner</span>
                <strong>gerald-mathew.me</strong>
                <span className="contact-action">View portfolio →</span>
              </a>
              <div className="contact-card">
                <span className="contact-label">Location</span>
                <strong>Owerri, Nigeria</strong>
                <span className="contact-action">Working locally and remotely</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="footer-brand" href="#top" aria-label="Back to top">
            <img src="/logo-dark.svg" alt="Crestbridge Technologies" />
          </a>
          <p>© {new Date().getFullYear()} Crestbridge Technologies - Connecting Ideas to Innovation.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
