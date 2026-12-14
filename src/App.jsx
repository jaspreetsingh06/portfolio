import React, { useEffect, useRef, useState } from 'react'


const profile = {
  name: 'Jaspreet Singh',
  role: 'Full-stack developer',
  intro:
    'I build web apps end to end with React, Node.js and MongoDB. My latest project is a deployed job portal with JWT authentication.',
  email: 'jasspreetsingh4350@gmail.com',
  github: 'https://github.com/jaspreetsingh06',
  linkedin: 'https://www.linkedin.com/in/jaspreet-singh006/', 
  resume: '/resume.pdf', 
  photo: '/profile.jpg', 
}

const projects = [
  {
    name: 'CareerConnect',
    type: 'Full-stack job portal',
    description:
      'Browse, search and filter jobs served from a REST API. Users sign up and log in with JWT authentication, and the session survives a refresh.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    live: 'https://careerconnect-js.vercel.app/',
    code: [
      { label: 'Frontend code', url: 'https://github.com/jaspreetsingh06/career-connect-app' },
      { label: 'Backend code', url: 'https://github.com/jaspreetsingh06/career-connect-backend' },
    ],
  },
  {
    name: 'Weather App',
    type: 'API integration',
    description: 'Search any city for live weather. Chains two API calls, handles loading and errors, and reopens your last city.',
    stack: ['React', 'Tailwind CSS', 'Open-Meteo API'],
    live: 'https://weather-app0-omega.vercel.app/', 
    code: [{ label: 'View code', url: 'https://github.com/jaspreetsingh06/weather-app' }],
  },
  {
    name: 'Todo App',
    type: 'State management',
    description: 'Add, edit, complete and delete tasks. Tasks are saved in localStorage and stay after a refresh.',
    stack: ['React', 'Tailwind CSS', 'localStorage'],
    live: 'https://todo-app-by-jass.vercel.app/',
    code: [{ label: 'View code', url: 'https://github.com/jaspreetsingh06/todo-app' }],
  },
  {
    name: 'Notes App',
    type: 'CRUD and persistence', 
    description: 'Create, edit and delete notes. Notes are saved in the browser so they stay after a refresh.', // TODO: adjust
    stack: ['React', 'Tailwind CSS', 'localStorage'], 
    live: 'https://notes-app-psi-weld.vercel.app/', 
    code: [{ label: 'View code', url: 'https://github.com/jaspreetsingh06/notes-app' }],
  },
]

const skills = [
  { group: 'Frontend', items: ['JavaScript (ES6+)', 'React', 'React Router', 'Tailwind CSS', 'HTML & CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'MongoDB & Mongoose', 'REST APIs', 'JWT & bcrypt'] },
  { group: 'Core and tools', items: ['Data structures & algorithms', 'DBMS, OOP, OS, Networks', 'Git & GitHub', 'Vercel & Render'] },
]

const marquee = ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'JWT', 'REST APIs', 'Git', 'DSA']
const navLinks = ['About', 'Projects', 'Contact']

// ---------- HELPERS ----------
const Reveal = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${shown ? 'in' : ''} ${className}`}>
      {children}
    </div>
  )
}

const Spot = ({ children, className = '' }) => (
  <div
    className={`spot ${className}`}
    onMouseMove={(e) => {
      const r = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
      e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
    }}
  >
    {children}
  </div>
)

const Button = ({ href, children, solid }) => (
  <a
    href={href}
    target={href.startsWith('http') ? '_blank' : undefined}
    rel='noreferrer'
    className={
      'inline-block rounded-lg px-5 py-2.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ' +
      (solid ? 'bg-accent text-paper hover:brightness-110' : 'border border-line bg-card/60 text-ink hover:border-accent')
    }
  >
    {children}
  </a>
)

const Heading = ({ children, sub }) => (
  <Reveal>
    <h2 className='font-display text-3xl font-bold tracking-tight md:text-5xl'>{children}</h2>
    {sub && <p className='mt-3 max-w-xl text-muted'>{sub}</p>}
  </Reveal>
)

// ---------- HERO PIECES ----------
const Photo = () => {
  const [failed, setFailed] = useState(false)
  return (
    <div className='relative mx-auto w-64 md:w-80'>
      <div className='ring rounded-3xl p-[3px]'>
        <div className='aspect-4/5 overflow-hidden rounded-[21px] bg-card'>
          {failed ? (
            <div className='flex h-full items-center justify-center font-display text-7xl font-bold text-accent'>
              {profile.name
                .split(' ')
                .map((w) => w[0])
                .join('')}
            </div>
          ) : (
            <img src={profile.photo} alt={profile.name} className='h-full w-full object-cover' onError={() => setFailed(true)} />
          )}
        </div>
      </div>
      <div className='absolute -left-3 bottom-8 flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm font-medium shadow-lg'>
        <span className='h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400' />
        Open to entry-level roles
      </div>
    </div>
  )
}

// One request, played step by step through the real stack
const nodes = [
  { title: 'React', note: 'Vercel' },
  { title: 'Express API', note: 'Render' },
  { title: 'MongoDB', note: 'Atlas' },
]
const steps = [
  'Browser sends GET /api/jobs',
  'Express runs Job.find()',
  'MongoDB returns the documents',
  'Express sends the JSON back',
  'React renders the job cards',
]
const activeNode = [0, 1, 2, 1, 0]

const Pipeline = () => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [step, setStep] = useState(reduce ? 4 : 0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setStep((s) => (s + 1) % steps.length), 1500)
    return () => clearInterval(t)
  }, [reduce])

  return (
    <div className='rounded-2xl border border-line bg-card/70 p-5 backdrop-blur md:p-6'>
      <p className='mb-4 text-sm text-muted'>What happens when you open the jobs page in CareerConnect</p>

      <div className='flex items-center gap-2 md:gap-3'>
        {nodes.map((n, i) => (
          <React.Fragment key={n.title}>
            <div
              className={
                'flex-1 rounded-xl border px-3 py-3 transition-all duration-500 md:px-4 ' +
                (activeNode[step] === i ? 'node-on bg-paper' : 'border-line')
              }
            >
              <p className='font-display text-base font-bold md:text-lg'>{n.title}</p>
              <p className='text-xs text-muted md:text-sm'>{n.note}</p>
            </div>
            {i < nodes.length - 1 && (
              <span aria-hidden='true' className='text-accent'>
                →
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      <p className='mt-4 font-mono text-sm text-accent'>
        {step + 1}/{steps.length} {steps[step]}
        <span className='cursor'>_</span>
      </p>

      <pre
        className={
          'mt-3 overflow-x-auto rounded-xl bg-paper p-4 font-mono text-xs leading-relaxed text-mint transition-opacity duration-500 md:text-sm ' +
          (step === 4 ? 'opacity-100' : 'opacity-25')
        }
      >{`[
  { "post": "Frontend Developer",
    "companyName": "Google", ... },
  ...
]`}</pre>
    </div>
  )
}

// ---------- PAGE ----------
const App = () => {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      setProgress((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const featured = projects[0]
  const others = projects.slice(1)

  return (
    <div className='min-h-screen'>
      {/* Background glow */}
      <div className='pointer-events-none fixed inset-0 -z-10 overflow-hidden' aria-hidden='true'>
        <div className='blob -left-20 top-0 h-96 w-96 bg-accent' />
        <div className='blob -right-24 top-1/3 h-96 w-96 bg-violet' style={{ animationDelay: '-6s' }} />
        <div className='blob bottom-0 left-1/3 h-80 w-80 bg-mint' style={{ animationDelay: '-12s' }} />
      </div>

      {/* Nav + scroll progress */}
      <header className='sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur'>
        <div className='h-0.5 bg-accent transition-[width] duration-100' style={{ width: `${progress}%` }} />
        <nav className='mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5'>
          <a href='#top' className='font-display text-lg font-bold'>
            <span className='sm:hidden'>JS</span>
            <span className='hidden sm:inline'>{profile.name}</span>
          </a>
          <div className='flex items-center gap-4 text-sm font-medium text-muted sm:gap-6'>
            {navLinks.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className='hover:text-ink'>
                {l}
              </a>
            ))}
            <a href={profile.resume} className='rounded-lg border border-accent px-3.5 py-1.5 text-accent transition hover:bg-accent hover:text-paper'>
              Resume
            </a>
          </div>
        </nav>
      </header>

      <main id='top' className='mx-auto max-w-5xl px-5'>
        {/* Hero */}
        <section className='grid items-center gap-14 py-16 md:grid-cols-[1.2fr_1fr] md:py-24'>
          <Reveal>
            <p className='text-sm font-medium text-accent'>{profile.role}</p>
            <h1 className='mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl'>
              I build the whole app, from the button to the database.
            </h1>
            <p className='mt-6 max-w-lg text-lg text-muted'>{profile.intro}</p>
            <div className='mt-8 flex flex-wrap gap-3'>
              <Button href='#projects' solid>
                See my projects
              </Button>
              <Button href='#contact'>Contact me</Button>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <Photo />
          </Reveal>
        </section>

        {/* Live request flow */}
        <Reveal className='pb-12'>
          <Pipeline />
        </Reveal>

        {/* Tech marquee */}
        <div className='overflow-hidden border-y border-line py-4' aria-hidden='true'>
          <div className='marquee gap-10 font-display text-xl font-bold text-muted'>
            {[...marquee, ...marquee].map((t, i) => (
              <span key={i} className='whitespace-nowrap pr-10'>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* About */}
        <section id='about' className='scroll-mt-20 py-20'>
          <Heading>About</Heading>
          <Reveal delay={100}>
            <p className='mt-5 max-w-2xl text-muted'>
              I started with small React apps and kept building until I could ship a complete product: a UI, an API, a
              database, authentication and two deployments. I like understanding why something works, so I debug
              problems instead of copying fixes. I am looking for an entry-level frontend or full-stack role.
            </p>
          </Reveal>

          <div className='mt-10 grid gap-5 md:grid-cols-3'>
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={i * 120}>
                <Spot className='h-full rounded-2xl border border-line bg-card/70 p-5'>
                  <h3 className='font-display text-lg font-bold'>{s.group}</h3>
                  <ul className='mt-4 flex flex-wrap gap-2'>
                    {s.items.map((item) => (
                      <li key={item} className='rounded-md bg-paper px-2.5 py-1 text-sm'>
                        {item}
                      </li>
                    ))}
                  </ul>
                </Spot>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id='projects' className='scroll-mt-20 pb-20'>
          <Heading sub='The first one is my main project. The others show how I practised each skill.'>Projects</Heading>

          <Reveal className='mt-10'>
            <Spot className='rounded-3xl border border-accent bg-card/80 p-7 md:p-10'>
              <p className='text-sm text-muted'>{featured.type}</p>
              <h3 className='mt-1 font-display text-3xl font-bold md:text-4xl'>{featured.name}</h3>
              <p className='mt-4 max-w-2xl text-muted'>{featured.description}</p>
              <ul className='mt-5 flex flex-wrap gap-2'>
                {featured.stack.map((t) => (
                  <li key={t} className='rounded-md bg-paper px-2.5 py-1 text-sm'>
                    {t}
                  </li>
                ))}
              </ul>
              <div className='mt-7 flex flex-wrap gap-3'>
                <Button href={featured.live} solid>
                  Open live site
                </Button>
                {featured.code.map((c) => (
                  <Button key={c.url} href={c.url}>
                    {c.label}
                  </Button>
                ))}
              </div>
            </Spot>
          </Reveal>

          <div className='mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {others.map((p, i) => (
              <Reveal key={p.name} delay={i * 120} className={i === 2 ? 'md:col-span-2 lg:col-span-1' : ''}>
                <Spot className='flex h-full flex-col rounded-2xl border border-line bg-card/70 p-6'>
                  <p className='text-sm text-muted'>{p.type}</p>
                  <h3 className='mt-1 font-display text-2xl font-bold'>{p.name}</h3>
                  <p className='mt-3 text-muted'>{p.description}</p>
                  <ul className='mt-4 flex flex-wrap gap-2'>
                    {p.stack.map((t) => (
                      <li key={t} className='rounded-md bg-paper px-2.5 py-1 text-sm'>
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className='mt-auto flex flex-wrap gap-3 pt-6'>
                    {p.live && (
                      <Button href={p.live} solid>
                        Open live site
                      </Button>
                    )}
                    {p.code.map((c) => (
                      <Button key={c.url} href={c.url}>
                        {c.label}
                      </Button>
                    ))}
                  </div>
                </Spot>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id='contact' className='scroll-mt-20 pb-20'>
          <Reveal>
            <Spot className='rounded-3xl border border-line bg-card/80 p-8 text-center md:p-14'>
              <h2 className='font-display text-3xl font-bold tracking-tight md:text-5xl'>Let's work together</h2>
              <p className='mx-auto mt-4 max-w-xl text-muted'>
                I am open to entry-level roles and internships. The quickest way to reach me is email.
              </p>
              <div className='mt-8 flex flex-wrap justify-center gap-3'>
                <Button href={`mailto:${profile.email}`} solid>
                  Email me
                </Button>
                <Button href={profile.github}>GitHub</Button>
                <Button href={profile.linkedin}>LinkedIn</Button>
              </div>
            </Spot>
          </Reveal>
        </section>
      </main>

      <footer className='border-t border-line py-6 text-center text-sm text-muted'>
        Built by {profile.name} with React and Tailwind CSS.
      </footer>
    </div>
  )
}

export default App