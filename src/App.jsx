import './App.css'

const navItems = [
  'Search',
  'About Us',
  'Services',
  'News & Articles',
  'Contact Us',
]

const jobCards = [
  {
    id: '58124',
    title: 'Account Executive (Fresh Grads Are Welcome)',
    salary: '20,000-25,000 THB',
    location: 'Bangkok',
    category: 'IT, Software, Telecommunications',
  },
  {
    id: '58645',
    title: 'Accounting & Finance Staff (AP)',
    salary: '25,000-28,000 THB',
    location: 'Bangkok',
    category: 'Banking, Finance, Securities, Insurance',
  },
  {
    id: '58652',
    title: 'Research & Development (Food Product)',
    salary: '30,000-41,000 THB',
    location: 'Bangkok',
    category: 'Hospitality, Food & Beverage',
  },
  {
    id: '58653',
    title: 'Sales Assistant Manager',
    salary: '40,000-55,000 THB',
    location: 'Bangkok',
    category: 'Trading',
  },
]

const services = [
  'Recruitment and executive search',
  'HR consulting and organizational design',
  'Payroll, training, and outsourced HR support',
]

const updates = [
  {
    type: 'Event & Marketing Campaign',
    title: 'Strategic succession planning seminar',
    date: '2026.04.01',
  },
  {
    type: 'Event & Marketing Campaign',
    title: 'Highlights from Empowering Global Careers 2026',
    date: '2026.03.20',
  },
  {
    type: 'Event & Marketing Campaign',
    title: 'Highlights from SocialBiz Career Fair 2026',
    date: '2026.03.09',
  },
]

const articles = [
  {
    tag: 'All',
    title: 'Thank you for joining our seminar',
    date: '2026.03.30',
  },
  {
    tag: 'All',
    title: 'The silent risks behind losing top performers',
    date: '2026.03.30',
  },
  {
    tag: 'All',
    title: 'Turning job value into compensation',
    date: '2026.03.24',
  },
]

const steps = [
  {
    number: '01',
    title: 'Online Registration & Interview',
    text: 'Register with your profile and speak with an advisor so we can match suitable opportunities and explain the next steps.',
  },
  {
    number: '02',
    title: 'Seminar and Interview Preparation',
    text: 'After screening, we coordinate interviews and help you prepare with practical guidance tailored to the role.',
  },
  {
    number: '03',
    title: 'Start Working',
    text: 'Once you receive an offer, we continue supporting onboarding, documentation, and visa coordination where needed.',
  },
]

const faqs = [
  {
    question: 'Is there a service fee?',
    answer:
      'There is no service fee for job seekers. Consultation, registration, and job introduction are free.',
  },
  {
    question: 'What is the process from applying to receiving an offer?',
    answer:
      'We review your profile, arrange a consultation, introduce matching vacancies, and coordinate interviews through to offer stage.',
  },
  {
    question: 'Can overseas candidates apply?',
    answer:
      'Yes. Roles depend on company requirements, but support for relocation and visa processing can be included.',
  },
]

function App() {
  return (
    <div className="page-shell">
      <div className="utility-bar">
        <div className="utility-links">
          <a href="/">Job seeker</a>
          <a href="/">Corporate</a>
        </div>
        <div className="utility-meta">
          <span>Language</span>
          <span>EN / JP / TH</span>
        </div>
      </div>

      <header className="site-header">
        <a className="brand" href="/">
          <span className="brand-mark">P</span>
          <span className="brand-copy">
            <strong>Pasona Thailand</strong>
            <small>Recruitment Agency & HR Solutions</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item} href="/">
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="ghost-button" href="/">
            Register
          </a>
          <a className="solid-button" href="/">
            Login
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Find The Best Job</p>
            <h1>Position & Career Support With Us</h1>
            <p className="hero-text">
              Search for opportunities at major companies, consult with HR
              specialists, and build the next step in your career with focused
              support in Thailand.
            </p>
            <div className="hero-actions">
              <a className="solid-button" href="/">
                Register
              </a>
              <a className="text-link" href="/">
                For corporate reps
              </a>
            </div>
          </div>

          <div className="search-panel">
            <div className="section-heading">
              <span className="slash">/</span>
              <div>
                <p className="eyebrow">Search</p>
                <h2>Find A Job</h2>
              </div>
            </div>

            <form className="job-search">
              <label>
                <span>Type of industry</span>
                <select defaultValue="IT, Software, Telecommunications">
                  <option>IT, Software, Telecommunications</option>
                  <option>Manufacturing</option>
                  <option>Consulting</option>
                  <option>Banking & Finance</option>
                </select>
              </label>
              <label>
                <span>Job type</span>
                <select defaultValue="Sales(Corporate)">
                  <option>Sales(Corporate)</option>
                  <option>Accounting & Finance</option>
                  <option>Software Engineer</option>
                  <option>Marketing</option>
                </select>
              </label>
              <label>
                <span>Work location</span>
                <select defaultValue="Bangkok">
                  <option>Bangkok</option>
                  <option>Chonburi</option>
                  <option>Rayong</option>
                  <option>Samut Prakan</option>
                </select>
              </label>
              <label className="full-width">
                <span>Keyword</span>
                <input type="text" placeholder="Search by title or skill" />
              </label>
              <button className="search-button" type="button">
                Search
              </button>
            </form>
          </div>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <span className="slash">/</span>
            <div>
              <p className="eyebrow">Jobs</p>
              <h2>Newly Arrived Jobs</h2>
            </div>
          </div>

          <div className="jobs-grid">
            {jobCards.map((job) => (
              <article className="job-card" key={job.id}>
                <span className="job-badge">New</span>
                <h3>
                  {job.id} {job.title}
                </h3>
                <ul>
                  <li>{job.salary}</li>
                  <li>{job.location}</li>
                  <li>{job.category}</li>
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-banner">
          <div>
            <p className="eyebrow">Consultation</p>
            <h2>Would you like to consult with Pasona Thailand first?</h2>
          </div>
          <a className="solid-button" href="/">
            Register
          </a>
        </section>

        <section className="story-grid">
          <article className="story-card accent-card">
            <div className="section-heading">
              <span className="slash">/</span>
              <div>
                <p className="eyebrow">About</p>
                <h2>Solutions to Society&apos;s Problems</h2>
              </div>
            </div>
            <p>
              Pasona Group&apos;s mission is to harness the potential of each
              individual and create comfortable, meaningful ways of working and
              living.
            </p>
            <p>
              We support a society where people can find work they like, grow in
              fair workplaces, and pursue long-term career ambitions.
            </p>
            <a className="text-link" href="/">
              View all
            </a>
          </article>

          <article className="story-card">
            <div className="section-heading">
              <span className="slash">/</span>
              <div>
                <p className="eyebrow">Service</p>
                <h2>Comprehensive HR Support</h2>
              </div>
            </div>
            <p>
              From hiring to training and payroll, Pasona supports HR strategies
              with decades of recruitment experience across Thailand and the
              region.
            </p>
            <ul className="service-list">
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
            <a className="text-link" href="/">
              View all
            </a>
          </article>
        </section>

        <section className="news-layout">
          <article className="news-column">
            <div className="section-heading">
              <span className="slash">/</span>
              <div>
                <p className="eyebrow">Announcement</p>
                <h2>Latest Updates</h2>
              </div>
            </div>
            <div className="news-list">
              {updates.map((item) => (
                <a className="news-item" href="/" key={item.title}>
                  <span>{item.type}</span>
                  <strong>{item.title}</strong>
                  <time>{item.date}</time>
                </a>
              ))}
            </div>
          </article>

          <article className="news-column">
            <div className="section-heading">
              <span className="slash">/</span>
              <div>
                <p className="eyebrow">News & Articles</p>
                <h2>Insights From Pasona Thailand</h2>
              </div>
            </div>
            <div className="news-list">
              {articles.map((item) => (
                <a className="news-item" href="/" key={item.title}>
                  <span>{item.tag}</span>
                  <strong>{item.title}</strong>
                  <time>{item.date}</time>
                </a>
              ))}
            </div>
          </article>
        </section>

        <section className="cta-banner cta-banner--subtle">
          <div>
            <p className="eyebrow">Job Seeker</p>
            <h2>If you would like to search for jobs with Pasona, please click here.</h2>
          </div>
          <a className="ghost-button" href="/">
            Search jobs
          </a>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <span className="slash">/</span>
            <div>
              <p className="eyebrow">Flow</p>
              <h2>How It Works</h2>
            </div>
          </div>
          <div className="flow-grid">
            {steps.map((step) => (
              <article className="flow-card" key={step.number}>
                <span className="flow-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section faq-section">
          <div className="section-heading">
            <span className="slash">/</span>
            <div>
              <p className="eyebrow">FAQ</p>
              <h2>Frequently Asked Questions</h2>
            </div>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <article className="faq-item" key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
