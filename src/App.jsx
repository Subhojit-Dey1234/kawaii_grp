import kawaiiLogo from './assets/kawaii-logo.svg'

const navItems = [
  'Search',
  'About Us',
  'Services',
  'News & Articles',
  'Contact Us',
]

const jobs = [
  {
    id: '58124',
    title: 'Account Executive (Fresh Grads Are Welcome)',
    salary: '20,000-25,000 (BDT)',
    location: 'Dhaka',
    category: 'IT, Software, Telecommunications',
  },
  {
    id: '58645',
    title: 'Accounting & Finance Staff (AP)',
    salary: '25,000-28,000 (BDT)',
    location: 'Dhaka',
    category: 'Banking, Finance, Securities, Insurance',
  },
  {
    id: '58652',
    title: 'Research & Development (Food Product)',
    salary: '30,000-41,000 (BDT)',
    location: 'Dhaka',
    category: 'Service(Hotel, Travel, Beauty, Restaurant)',
  },
  {
    id: '58653',
    title: 'Sales Assistant Manager',
    salary: '40,000-55,000 (BDT)',
    location: 'Chattogram',
    category: 'Trading',
  },
  {
    id: '58654',
    title: 'Sales Manager (South Asia Market)',
    salary: '90,000-150,000 (BDT)',
    location: 'Gazipur',
    category: 'IT, Software, Telecommunications',
  },
]

const announcements = [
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
    type: 'All',
    title: 'Thank you for joining our seminar',
    date: '2026.03.30',
  },
  {
    type: 'All',
    title: 'The silent risks behind losing top performers',
    date: '2026.03.30',
  },
  {
    type: 'All',
    title: 'Turning job value into compensation',
    date: '2026.03.24',
  },
]

const flowSteps = [
  {
    number: '01',
    title: 'Online Registration & Interview',
    body: 'First, register with Kawaii. We conduct an interview based on the information you have registered, then introduce suitable openings and explain the next step.',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
  },
  {
    number: '02',
    title: 'Seminar and Interview Preparation',
    body: 'After screening the documents, Kawaii arranges an interview with the company and supports your preparation before each round.',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
  },
  {
    number: '03',
    title: 'Start Working',
    body: 'After the offer and employment contract are confirmed, we continue to support onboarding and the transition to your new role.',
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80',
  },
]

const faqs = [
  {
    q: 'Is there a service fee?',
    a: 'There is no service fee for job seekers. You can consult with a career advisor, register, apply for a job, and start working for free.',
  },
  {
    q: 'Please explain the process from applying for a job to receiving a job offer.',
    a: 'Once you register or apply, we arrange a meeting with a career advisor to review your experience and skills. If a vacancy matches your profile, we introduce you to the company and coordinate interviews through to the offer stage.',
  },
]

const industries = [
  'IT, Software, Telecommunications',
  'Manufacturing',
  'Trading',
  'Banking, Finance, Securities, Insurance',
]

const jobTypes = [
  'Sales(Corporate)',
  'Accounting & Finance',
  'Software Engineer',
  'Business Development',
]

const locations = ['Dhaka', 'Chattogram', 'Gazipur', 'Narayanganj']

function SectionTitle({ label, title, description }) {
  return (
    <div className="mb-7">
      <div className="mb-2 flex items-center gap-3">
        <span className="text-2xl font-semibold text-[#d70f30]">/</span>
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#d70f30]">
          {label}
        </span>
      </div>
      <h2 className="font-sans text-[1.95rem] font-bold uppercase tracking-[0.02em] text-[#111111] md:text-[2.3rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#575757]">
          {description}
        </p>
      ) : null}
    </div>
  )
}

function App() {
  return (
    <div className="bg-white">
      <div className="border-b border-[#ececec]">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-4 py-3 text-[11px] uppercase tracking-[0.14em] text-[#666666] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <a href="/">Job seeker</a>
            <a href="/">Corporate</a>
          </div>
          <div className="flex items-center gap-5">
            <span>Language</span>
            <a href="/">English</a>
            <a href="/">日本語</a>
            <a href="/">বাংলা</a>
          </div>
        </div>
      </div>

      <header className="border-b border-[#ececec]">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-4 py-5 lg:flex-row lg:items-center lg:justify-between">
          <a href="/" className="flex items-center gap-4">
            <img
              src={kawaiiLogo}
              alt="Kawaii Group"
              className="h-12 w-auto sm:h-14"
            />
            <div className="hidden sm:block">
              <div className="text-[12px] uppercase tracking-[0.16em] text-[#777777]">
                Bangladesh
              </div>
              <div className="mt-1 text-[12px] uppercase tracking-[0.16em] text-[#777777]">
                Recruitment Agency & HR Solutions
              </div>
            </div>
          </a>

          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-[13px] font-bold uppercase tracking-[0.08em] text-[#222222]">
            {navItems.map((item) => (
              <a key={item} href="/">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-full border border-[#d70f30] px-5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#d70f30]"
            >
              Register
            </a>
            <a
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#d70f30] px-5 text-[12px] font-bold uppercase tracking-[0.08em] text-white"
            >
              Login
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-[1180px] gap-10 px-4 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-14">
          <div className="pt-2">
            <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#d70f30]">
              Find The Best Job
            </div>
            <h1 className="mt-4 text-[44px] font-bold uppercase leading-[1.05] tracking-[0.01em] text-[#111111] md:text-[64px]">
              Position & Career
              <br />
              Support With Us
            </h1>
            <p className="mt-6 max-w-[560px] text-[15px] leading-8 text-[#5d5d5d]">
              Search for interesting job openings at major companies. Support
              the recruitment of appropriate personnel in Bangladesh and build
              stronger career systems with Kawaii.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#d70f30] px-7 text-[12px] font-bold uppercase tracking-[0.08em] text-white"
              >
                Register
              </a>
              <a
                href="/"
                className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#111111]"
              >
                For corporate reps, this way
              </a>
            </div>
          </div>

          <div className="rounded-none border border-[#ebebeb] bg-[#fafafa] p-6 md:p-8">
            <SectionTitle label="Search" title="Find A Job" />
            <form className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#111111]">
                  Type of industry
                </span>
                <select className="h-12 border border-[#dddddd] bg-white px-4 text-[14px] text-[#333333] outline-none">
                  {industries.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#111111]">
                  Job type
                </span>
                <select className="h-12 border border-[#dddddd] bg-white px-4 text-[14px] text-[#333333] outline-none">
                  {jobTypes.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#111111]">
                  Work location
                </span>
                <select className="h-12 border border-[#dddddd] bg-white px-4 text-[14px] text-[#333333] outline-none">
                  {locations.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 md:col-span-2">
                <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#111111]">
                  Keyword
                </span>
                <input
                  type="text"
                  placeholder="Search"
                  className="h-12 border border-[#dddddd] bg-white px-4 text-[14px] text-[#333333] outline-none placeholder:text-[#999999]"
                />
              </label>
              <button
                type="button"
                className="inline-flex h-12 items-center justify-center bg-[#111111] px-8 text-[12px] font-bold uppercase tracking-[0.08em] text-white"
              >
                Search
              </button>
            </form>
          </div>
        </section>

        <section className="border-t border-[#efefef]">
          <div className="mx-auto max-w-[1180px] px-4 py-14">
            <SectionTitle label="Jobs" title="Newly Arrived Jobs" />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
              {jobs.map((job) => (
                <article
                  key={job.id}
                  className="border border-[#ebebeb] bg-white p-5 transition hover:border-[#d70f30]"
                >
                  <div className="mb-4 inline-flex bg-[#d70f30] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                    New
                  </div>
                  <h3 className="min-h-[84px] text-[18px] font-bold leading-7 text-[#111111]">
                    {job.id} {job.title}
                  </h3>
                  <div className="mt-4 space-y-3 text-[14px] leading-6 text-[#555555]">
                    <div>{job.salary}</div>
                    <div>{job.location}</div>
                    <div>{job.category}</div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8">
              <a
                href="/"
                className="inline-flex h-11 items-center justify-center border border-[#111111] px-6 text-[12px] font-bold uppercase tracking-[0.08em] text-[#111111]"
              >
                View all
              </a>
            </div>
          </div>
        </section>

        <section className="bg-[#f6f6f6]">
          <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-5 px-4 py-10 md:flex-row md:items-center">
            <h2 className="text-[28px] font-bold uppercase leading-tight text-[#111111] md:text-[34px]">
              Would you like to consult with Kawaii Bangladesh first?
            </h2>
            <a
              href="/"
              className="inline-flex h-12 items-center justify-center bg-[#d70f30] px-7 text-[12px] font-bold uppercase tracking-[0.08em] text-white"
            >
              Register
            </a>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1180px] gap-14 px-4 py-16">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80"
              alt="About Kawaii"
              className="h-full min-h-[320px] w-full border border-[#ebebeb] object-cover"
            />
            <div>
              <SectionTitle label="About" title="Solutions to Society's Problems" />
              <p className="text-[15px] leading-8 text-[#575757]">
                Kawaii Group&apos;s obligation is to harness the potential of
                the individual. That is, to support the creation of comfortable
                lifestyles for people everywhere and continue embracing new
                challenges with high aspirations.
              </p>
              <p className="mt-4 text-[15px] leading-8 text-[#575757]">
                Creating a society in which every person is able to find work
                they like and a career that complements their personal goals.
              </p>
              <div className="mt-6">
                <a
                  href="/"
                  className="inline-flex h-11 items-center justify-center border border-[#111111] px-6 text-[12px] font-bold uppercase tracking-[0.08em] text-[#111111]"
                >
                  View all
                </a>
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <SectionTitle label="Service" title="Comprehensive HR Support" />
              <p className="text-[15px] leading-8 text-[#575757]">
                Kawaii Group provides comprehensive HR support to companies
                expanding across Bangladesh and the region. We support all HR
                functions, including recruitment, training, payroll, HR
                consulting, outplacement, and more.
              </p>
              <p className="mt-4 text-[15px] leading-8 text-[#575757]">
                We always follow up each process and gather feedback, from the
                initial matching process through to the candidate&apos;s first day
                of work.
              </p>
              <div className="mt-6">
                <a
                  href="/"
                  className="inline-flex h-11 items-center justify-center border border-[#111111] px-6 text-[12px] font-bold uppercase tracking-[0.08em] text-[#111111]"
                >
                  View all
                </a>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80"
              alt="Kawaii services"
              className="h-full min-h-[320px] w-full border border-[#ebebeb] object-cover"
            />
          </div>
        </section>

        <section className="border-t border-[#efefef]">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-4 py-16 lg:grid-cols-2">
            <div>
              <SectionTitle label="Announcement" title="Announcement" />
              <div className="border-t border-[#efefef]">
                {announcements.map((item) => (
                  <a
                    href="/"
                    key={item.title}
                    className="block border-b border-[#efefef] py-5"
                  >
                    <div className="text-[11px] uppercase tracking-[0.12em] text-[#888888]">
                      {item.type}
                    </div>
                    <div className="mt-2 text-[18px] font-bold leading-7 text-[#111111]">
                      {item.title}
                    </div>
                    <div className="mt-3 text-[12px] uppercase tracking-[0.12em] text-[#888888]">
                      {item.date}
                    </div>
                  </a>
                ))}
              </div>
              <div className="mt-6">
                <a
                  href="/"
                  className="inline-flex h-11 items-center justify-center border border-[#111111] px-6 text-[12px] font-bold uppercase tracking-[0.08em] text-[#111111]"
                >
                  View all
                </a>
              </div>
            </div>

            <div>
              <SectionTitle
                label="News & Articles"
                title="News & Articles"
                description="We update information such as employee interviews, what's going on at the company, and information about recruitment. You can get a glimpse of Kawaii Bangladesh."
              />
              <div className="border-t border-[#efefef]">
                {articles.map((item) => (
                  <a
                    href="/"
                    key={item.title}
                    className="block border-b border-[#efefef] py-5"
                  >
                    <div className="text-[11px] uppercase tracking-[0.12em] text-[#888888]">
                      {item.type}
                    </div>
                    <div className="mt-2 text-[18px] font-bold leading-7 text-[#111111]">
                      {item.title}
                    </div>
                    <div className="mt-3 text-[12px] uppercase tracking-[0.12em] text-[#888888]">
                      {item.date}
                    </div>
                  </a>
                ))}
              </div>
              <div className="mt-6">
                <a
                  href="/"
                  className="inline-flex h-11 items-center justify-center border border-[#111111] px-6 text-[12px] font-bold uppercase tracking-[0.08em] text-[#111111]"
                >
                  View all
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f6f6f6]">
          <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-5 px-4 py-10 md:flex-row md:items-center">
            <div>
              <h2 className="text-[28px] font-bold uppercase leading-tight text-[#111111] md:text-[34px]">
                Would you like to consult with Kawaii Bangladesh first?
              </h2>
              <p className="mt-3 text-[15px] text-[#575757]">
                If you would like to search for jobs with Kawaii, please click
                here.
              </p>
            </div>
            <a
              href="/"
              className="inline-flex h-12 items-center justify-center bg-[#d70f30] px-7 text-[12px] font-bold uppercase tracking-[0.08em] text-white"
            >
              Register
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-4 py-16">
          <SectionTitle label="Flow" title="Flow" />
          <div className="grid gap-8 lg:grid-cols-3">
            {flowSteps.map((step) => (
              <article key={step.number} className="relative border border-[#ebebeb] p-6">
                <div className="text-[32px] font-bold leading-none text-[#d70f30]">
                  {step.number}
                </div>
                <img
                  src={step.image}
                  alt={step.title}
                  className="mt-5 h-44 w-full object-cover"
                />
                <h3 className="mt-5 text-[22px] font-bold leading-8 text-[#111111]">
                  {step.title}
                </h3>
                <p className="mt-4 text-[15px] leading-8 text-[#575757]">
                  {step.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#efefef]">
          <div className="mx-auto max-w-[1180px] px-4 py-16">
            <SectionTitle label="FAQ" title="FAQ" />
            <div className="border-t border-[#efefef]">
              {faqs.map((faq) => (
                <div key={faq.q} className="border-b border-[#efefef] py-6">
                  <div className="text-[20px] font-bold leading-8 text-[#111111]">
                    Q. {faq.q}
                  </div>
                  <div className="mt-4 text-[15px] leading-8 text-[#575757]">
                    A. {faq.a}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
