import { useEffect, useRef, useState } from 'react'
import ContactForm from './ContactForm.jsx'
import SocialProof from './SocialProof.jsx'
import { EMAIL, PHONE_DISPLAY, PORTFOLIO_URL, TEL_URL, WHATSAPP_URL } from './siteConfig'

const services = [
  {
    number: '01',
    title: 'Websites',
    description:
      'Clear, fast websites that explain what you do, publish updates and help parents, customers or students find the right information.',
    fit: 'Best for schools, organisations and businesses building a dependable online presence.',
  },
  {
    number: '02',
    title: 'Web Applications',
    description:
      'Browser-based platforms for results, admissions, bookings and internal tasks, built around the roles and permissions your team uses every day.',
    fit: 'Best for work that needs sign-in, structured data and repeatable workflows.',
  },
  {
    number: '03',
    title: 'Custom Business Software',
    description:
      'Tailored dashboards, data tools and integrations for the work off-the-shelf products cannot quite handle.',
    fit: 'Best when your process is specific and the tool needs to fit the team.',
  },
]

const proofPoints = [
  {
    title: 'Live school platforms',
    detail: 'Result and CBT portals in production',
  },
  {
    title: 'Websites, apps and software',
    detail: 'From first plan to handover',
  },
  {
    title: 'Built around real workflows',
    detail: 'Roles, permissions and clear data handling',
  },
  {
    title: 'Owerri, Nigeria',
    detail: 'Working locally and remotely',
  },
]

const projects = [
  {
    number: '01',
    title: 'Sherman Nagel Result Portal',
    description:
      'Role-based result management for teachers, administrators, students and guardians. Score entry, publishing, analytics, scratch-card PINs, CSV exports and QR-verifiable results in one platform.',
    stack: 'React · Node.js · Supabase · Cloudflare',
    href: 'https://portal.shermannagel.sch.ng',
    linkText: 'Visit live portal',
    visual: 'portal',
    // To add a real screenshot, include:
    // image: { src: '/work/result-portal.webp', alt: '...', width: 1200, height: 750 },
  },
  {
    number: '02',
    title: 'Sherman Nagel CBT Portal',
    description:
      'Computer-based testing for entrance aptitude exams. Candidates sign in with an Exam ID and PIN, take timed papers and receive published results, while administrators manage questions, schedules and flags.',
    stack: 'React · Node.js · Supabase · Cloudflare',
    href: 'https://cbt.shermannagel.sch.ng',
    linkText: 'Visit live portal',
    visual: 'exam',
    // To add a real screenshot, include:
    // image: { src: '/work/cbt-portal.webp', alt: '...', width: 1200, height: 750 },
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Understand',
    description:
      'We talk through the goal, the people who will use the system and the constraints you already know about.',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'We agree what will be built, what matters most and how the work will be reviewed.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'We design and develop in stages, with working builds you can see and feedback we can act on.',
  },
  {
    number: '04',
    title: 'Handover',
    description:
      'We launch the system, document the important parts and agree support options going forward.',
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
    question: 'Can you improve an existing system?',
    answer:
      'Yes. We can review what is already in place, identify the highest-value changes and build on it where that makes sense.',
  },
  {
    question: 'Do you work outside Owerri?',
    answer: 'Yes. We work with local clients and collaborate remotely with teams elsewhere.',
  },
  {
    question: 'What should I include in my first message?',
    answer:
      'A short note on the goal, the people who will use it, any deadline and what you already have is enough to start.',
  },
  {
    question: 'How soon will I hear back?',
    answer: 'We aim to reply within 2 business days.',
  },
  {
    question: 'How do I get in touch?',
    answer: `Send a message using the form on this page, email ${EMAIL}, or call ${PHONE_DISPLAY}. You can also message us on WhatsApp.`,
  },
]

// Add real client feedback here only when the owner provides it. The social-proof
// section stays out of the page while both arrays are empty.
const testimonials = []
// Example: { quote: '...', name: '...', role: '...' }
const metrics = []
// Example: { value: '12', label: 'systems launched' }

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"
        fill="currentColor"
        stroke="none"
      />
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

function PortalMockup() {
  return (
    <div className="work-visual portal-visual" aria-hidden="true">
      <div className="browser-shell">
        <div className="browser-bar">
          <span />
          <span />
          <span />
          <em>portal.shermannagel.sch.ng</em>
        </div>
        <div className="portal-screen">
          <div className="portal-side">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="portal-content">
            <div className="screen-heading">
              <span />
              <b />
            </div>
            <div className="screen-metrics">
              <i />
              <i />
              <i />
            </div>
            <div className="screen-table">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
      <span className="visual-note">Education platform / result portal</span>
    </div>
  )
}

function ExamMockup() {
  return (
    <div className="work-visual exam-visual" aria-hidden="true">
      <div className="exam-window">
        <div className="exam-bar">
          <span>MATHEMATICS</span>
          <em>32:14</em>
        </div>
        <div className="exam-progress">
          <i />
        </div>
        <div className="exam-body">
          <div className="exam-q">
            <b>12</b>
            <p>
              <i />
              <i />
              <i className="short" />
            </p>
          </div>
          <div className="exam-options">
            <div>
              <b>A</b>
              <i />
            </div>
            <div className="picked">
              <b>B</b>
              <i />
            </div>
            <div>
              <b>C</b>
              <i />
            </div>
            <div>
              <b>D</b>
              <i />
            </div>
          </div>
        </div>
        <div className="exam-foot">
          <em>PREV</em>
          <b>NEXT</b>
        </div>
      </div>
      <span className="visual-note">Computer-based testing / exam view</span>
    </div>
  )
}

function EmailAddress() {
  const [localPart, domain] = EMAIL.split('@')

  return (
    <>
      {localPart}
      <wbr />@{domain}
    </>
  )
}

function getInitialTheme() {
  if (typeof document === 'undefined') {
    return 'light'
  }

  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState('light')
  const [themeReady, setThemeReady] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const navRef = useRef(null)

  useEffect(() => {
    // The pre-paint theme script has already applied the saved/system theme to
    // <html>. Reading it here (after hydration) keeps the server and first client
    // render identical, so there is no hydration mismatch. This is an intentional
    // external-to-React read, not a cascading render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(getInitialTheme())
    setThemeReady(true)
  }, [])

  useEffect(() => {
    if (!themeReady) {
      return
    }

    document.documentElement.dataset.theme = theme

    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) {
      themeColor.setAttribute('content', theme === 'dark' ? '#071a2b' : '#ffffff')
    }

    const favicon = document.getElementById('favicon')
    if (favicon) {
      favicon.setAttribute('href', theme === 'dark' ? '/favicon-white.svg' : '/favicon.svg')
    }

    try {
      localStorage.setItem('crestbridge-theme', theme)
    } catch {
      // Storage may be unavailable; the toggle still works.
    }
  }, [theme, themeReady])

  useEffect(() => {
    if (!menuOpen) {
      return undefined
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    function handlePointerDown(event) {
      const target = event.target
      if (navRef.current?.contains(target) || menuButtonRef.current?.contains(target)) {
        return
      }
      setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [menuOpen])

  useEffect(() => {
    if (menuOpen) {
      navRef.current?.querySelector('a')?.focus()
    }
  }, [menuOpen])

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 861px)')

    function handleDesktopChange(event) {
      if (event.matches) {
        setMenuOpen(false)
      }
    }

    desktopQuery.addEventListener('change', handleDesktopChange)
    return () => desktopQuery.removeEventListener('change', handleDesktopChange)
  }, [])

  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <div id="top" className="site">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Crestbridge Technologies - home">
            <span className="brand-logo-card">
              <img
                className="logo-light"
                src="/logo-light.svg"
                alt=""
                aria-hidden="true"
                width="854"
                height="220"
              />
              <img
                className="logo-dark"
                src="/logo-dark.svg"
                alt=""
                aria-hidden="true"
                width="854"
                height="220"
              />
            </span>
          </a>
          <div className="header-actions">
            <nav
              id="primary-navigation"
              className={`site-nav${menuOpen ? ' is-open' : ''}`}
              aria-label="Primary"
              ref={navRef}
              onClick={(event) => {
                if (event.target.closest('a')) {
                  setMenuOpen(false)
                }
              }}
            >
              <a href="#work">Work</a>
              <a href="#services">Services</a>
              <a href="#process">Process</a>
              <a href="#about">About</a>
              <a href="#faq">FAQ</a>
              <a href="#contact">Contact</a>
              <a className="button button-primary nav-cta" href="#contact">
                Start a project
              </a>
            </nav>
            <a className="button button-primary header-cta" href="#contact">
              Start a project
            </a>
            <button
              className="theme-toggle"
              type="button"
              onClick={() => setTheme(nextTheme)}
              aria-label={`Switch to ${nextTheme} mode`}
              title={`Switch to ${nextTheme} mode`}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              className="mobile-menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
              ref={menuButtonRef}
            >
              <span className="menu-bars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-copy">
            <p className="eyebrow">Software company · Owerri, Nigeria</p>
            <h1 id="hero-title">
              Software your school or business can <span>run on.</span>
            </h1>
            <p className="hero-description">
              From school result portals to everyday business tools, Crestbridge Technologies builds
              websites, web applications and custom software for teams in Owerri and beyond. Clear
              process, practical design and systems people can actually use.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Start a project
              </a>
              <a className="button button-ghost" href="#work">
                See our work
              </a>
              <a
                className="button button-ghost"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </div>
            <p className="hero-contact">
              Prefer to talk? <a href={TEL_URL}>Call {PHONE_DISPLAY}</a>
            </p>
            <p className="hero-note">Tell us what you need. We reply within 2 business days.</p>
          </div>
        </section>

        <section className="proof" aria-label="Key facts about Crestbridge Technologies">
          <div className="container proof-grid">
            {proofPoints.map((point) => (
              <div className="proof-item" key={point.title}>
                <strong>{point.title}</strong>
                <span>{point.detail}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section work" id="work" aria-labelledby="work-title">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">Featured work</p>
              <h2 id="work-title">Real systems, built for real organisations.</h2>
              <p>
                Two production platforms delivered for Sherman Nagel schools, covering both result
                management and computer-based testing.
              </p>
            </div>
            <div className="work-grid">
              {projects.map((project) => (
                <article className="work-card" key={project.number}>
                  <span className="service-number">{project.number}</span>
                  <h3>{project.title}</h3>
                  {project.image ? (
                    <img
                      className="work-image"
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      loading="lazy"
                    />
                  ) : project.visual === 'portal' ? (
                    <PortalMockup />
                  ) : (
                    <ExamMockup />
                  )}
                  <p>{project.description}</p>
                  <span className="work-stack">{project.stack}</span>
                  <a
                    className="work-link"
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.linkText} <span aria-hidden="true">→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SocialProof testimonials={testimonials} metrics={metrics} />

        <section className="section services" id="services" aria-labelledby="services-title">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">What we do</p>
              <h2 id="services-title">Websites, web apps and software that fit.</h2>
              <p>
                Three focused services, each shaped around the people who will use the finished
                product and the work they need to do.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-fit">{service.fit}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process" id="process" aria-labelledby="process-title">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">How we work</p>
              <h2 id="process-title">A clear path from idea to handover.</h2>
              <p>
                Every project is shaped around its own goals, but the working rhythm stays simple
                and visible.
              </p>
            </div>
            <ol className="process-grid">
              {processSteps.map((step) => (
                <li className="process-step" key={step.number}>
                  <span className="service-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section about" id="about" aria-labelledby="about-title">
          <div className="container about-grid">
            <div className="about-copy">
              <p className="section-kicker">About us</p>
              <h2 id="about-title">A focused team with practical experience.</h2>
              <p>
                Based in Owerri, Imo State, Crestbridge Technologies works across public-facing
                websites, internal web applications and custom software. We start with the workflow,
                the people involved and the outcome they need, then shape a solution that fits.
              </p>
              <p>
                Our featured work includes live school platforms used for results and computer-based
                testing. That experience shapes how we think about access, data and reliability from
                the first conversation.
              </p>
              <a className="text-link" href="#owner">
                Meet the owner <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="about-card">
              <span className="about-card-label">Our approach</span>
              <strong>Start with the workflow. Build what fits.</strong>
              <p>
                We keep the technology purposeful, easy to use and ready to grow with the people who
                rely on it.
              </p>
            </div>
          </div>
        </section>

        <section className="section owner" id="owner" aria-labelledby="owner-title">
          <div className="container owner-grid">
            <div>
              <p className="section-kicker">About the owner</p>
              <h2 id="owner-title">Gerald Mathew, owner and lead developer.</h2>
            </div>
            <div>
              <p>
                Gerald leads design and development at Crestbridge Technologies, with hands-on
                experience across web interfaces, backend services and school systems. His wider
                portfolio includes production platforms, open-source tooling and systems projects.
              </p>
              <a
                className="text-link"
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                View portfolio <span aria-hidden="true">→</span>
              </a>
            </div>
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
              {faqs.map((faq, index) => (
                <details className="faq-item" key={faq.question}>
                  <summary
                    id={`faq-question-${index + 1}`}
                    aria-controls={`faq-answer-${index + 1}`}
                  >
                    {faq.question}
                  </summary>
                  <p id={`faq-answer-${index + 1}`}>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">Contact</p>
              <h2 id="contact-title">Tell us about your project.</h2>
              <p>
                Send a short note about the goal, the people who will use it and any deadline. We
                reply within 2 business days.
              </p>
            </div>
            <div className="contact-grid">
              <a className="contact-card" href={`mailto:${EMAIL}`}>
                <span className="contact-label">Email</span>
                <strong className="contact-email">
                  <EmailAddress />
                </strong>
                <span className="contact-action">Send an email →</span>
              </a>
              <a
                className="contact-card"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-label">WhatsApp</span>
                <strong>{PHONE_DISPLAY}</strong>
                <span className="contact-action">Message on WhatsApp →</span>
              </a>
              <a className="contact-card" href={TEL_URL}>
                <span className="contact-label">Phone</span>
                <strong>{PHONE_DISPLAY}</strong>
                <span className="contact-action">Call us →</span>
              </a>
              <div className="contact-card">
                <span className="contact-label">Location</span>
                <strong>Owerri, Nigeria</strong>
                <span className="contact-action contact-action-muted">
                  Working locally and remotely
                </span>
              </div>
              <a
                className="contact-card"
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-label">Owner</span>
                <strong>gerald-mathew.me</strong>
                <span className="contact-action">View portfolio →</span>
              </a>
            </div>
            <div className="contact-form-block">
              <h3 id="contact-form-title">Send a message</h3>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="footer-brand" href="#top" aria-label="Back to top">
            <img src="/logo-dark.svg" alt="" aria-hidden="true" width="854" height="220" />
          </a>
          <nav className="footer-nav" aria-label="Footer">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#about">About</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="footer-contact">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={TEL_URL}>Call {PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}>Email</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} Crestbridge Technologies · Owerri, Nigeria</p>
          <p>Connecting Ideas to Innovation.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
