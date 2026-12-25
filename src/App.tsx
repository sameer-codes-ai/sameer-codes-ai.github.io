import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUp, ArrowUpRight, Award, BookOpen,
  Code2, Cpu, Database, FileText, GitBranch, Github, LayoutTemplate, Linkedin,
  Mail, MapPin, Menu, Moon, Sun, Target, Terminal, Trophy, X,
} from 'lucide-react'
import portrait from './assets/sameer-kumar.webp'
import { github } from './portfolio'
import { Work, Research } from './Projects'

const resume = 'https://drive.google.com/file/d/1zp6i1NnWe3EVhCXef1O905ne79KTeXUu/view?usp=drive_link'
const email = 'mailto:sameer9085kumar@gmail.com'
const linkedin = 'https://www.linkedin.com/in/sameer4350'

const highlights = [
  {
    title: 'graVITas 2026 · Coordinator of Events',
    description: 'Handled logistics and operations for technical events at VIT Vellore’s annual festival.',
  },
  { title: 'graVITas 2025 · Volunteer', description: 'Volunteered at Expo 2.0, Celestia, and The Last Experiment.' },
  { title: 'ACM C2C 2026 · BackendBhai', description: 'Helped build a request inspector that traces calls across services and databases.' },
  { title: 'ACM C2C 2025 · LeetFlix', description: 'Built and Dockerized a quiz platform for fans of TV shows.' },
  { title: 'DevJams ’24 (GDG)', description: 'Built Cryptic Bird, a blockchain-integrated arcade game.' },
  { title: 'Urban Vision Hackathon', description: 'Placed fifth nationally with an Indian traffic detection model.' },
]

const skills = [
  { title: 'Languages', items: ['C / C++', 'Java', 'Python', 'JavaScript', 'TypeScript'], icon: Code2 },
  { title: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'HTML / CSS'], icon: LayoutTemplate },
  { title: 'Backend', items: ['Node.js', 'Express', 'NestJS', 'FastAPI', 'Flask'], icon: Terminal },
  { title: 'Database & cloud', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'], icon: Database },
  { title: 'AI & ML', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Pandas', 'NumPy'], icon: Cpu },
  { title: 'Tools & DevOps', items: ['Git / GitHub', 'Docker', 'Linux', 'VS Code', 'Figma'], icon: GitBranch },
]

const milestones = [
  { value: '500+', label: 'DSA problems solved', icon: BookOpen, href: `${github}/LeetCode-Submissions` },
  { value: 'Top 22%', label: 'LeetCode Weekly 503', icon: Target, href: 'https://leetcode.com/u/sameer_codes_ai/' },
  { value: '5th of 100+', label: 'Urban Vision AI Hackathon', icon: Trophy },
  { value: 'Gold medal', label: 'National Science Olympiad', icon: Award },
]

const goals = [
  'Reach a 1900+ LeetCode rating',
  'Publish AI research',
  'Win a national hackathon',
  'Build open-source projects',
]

function ThemeToggle() {
  const [isDark, setIsDark] = useState(document.documentElement.dataset.theme === 'dark')
  const hasOverride = useRef(false)
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode'

  useEffect(() => {
    const theme = isDark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  }, [isDark])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme')
      if (saved === 'dark' || saved === 'light') return
    } catch { /* Without storage, start with the device preference. */ }
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    function followSystem() {
      if (!hasOverride.current) setIsDark(system.matches)
    }
    system.addEventListener('change', followSystem)
    return () => system.removeEventListener('change', followSystem)
  }, [])

  function toggleTheme() {
    hasOverride.current = true
    setIsDark(!isDark)
    try {
      localStorage.setItem('theme', isDark ? 'light' : 'dark')
    } catch { /* Keep the chosen theme for this page. */ }
  }

  return (
    <button className="icon-button" type="button" onClick={toggleTheme} aria-label={label} title={label}>
      {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </button>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)

  return (
    <header className="site-header"
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          menu.current?.focus()
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <div className="container header-inner">
        <a className="wordmark" href="#top" aria-label="Sameer Kumar, home" onClick={() => setOpen(false)}>
          SK<span>.</span>
        </a>
        <div className="header-actions">
          <ThemeToggle />
          <a className="button header-contact" href="#contact" onClick={() => setOpen(false)}>
            Get in touch <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <button className="icon-button menu-toggle" ref={menu} type="button"
            aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <nav className="site-nav" id="navigation" data-open={open} aria-label="Main navigation"
          onClick={() => setOpen(false)}>
          <a href="#work">Projects</a>
          <a href="#research">Research</a>
          <a href="#about">About</a>
          <a href="#expertise">Skills</a>
          <a href="#metrics">Milestones</a>
        </nav>
      </div>
    </header>
  )
}

function Portrait() {
  return (
    <figure className="portrait">
      <div className="portrait-photo">
        <img src={portrait} alt="Sameer Kumar by the water" width={1080} height={1440} fetchPriority="high" />
      </div>
      <svg className="orbit" viewBox="0 0 500 420" fill="none" aria-hidden="true">
        <ellipse cx="250" cy="210" rx="256" ry="89" transform="rotate(-25 250 210)" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="36" cy="335" r="5" fill="currentColor" />
      </svg>
      <svg className="sparkles" viewBox="0 0 500 420" aria-hidden="true">
        <path d="M86 52Q89 77 112 79Q89 82 86 106Q83 82 60 79Q83 76 86 52Z" />
        <path d="M119 36Q120 49 132 50Q120 51 119 64Q118 51 106 50Q118 49 119 36Z" />
        <path d="M450 223Q452 242 470 244Q452 246 450 265Q448 246 430 244Q448 242 450 223Z" />
      </svg>
      <figcaption><MapPin size={16} aria-hidden="true" /> Vellore, India</figcaption>
    </figure>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="availability"><span aria-hidden="true" />Open to opportunities</p>
          <h1 id="hero-heading">Sameer Kumar<span>.</span></h1>
          <p className="role">Full-stack developer <span>&amp;</span> ML researcher</p>
          <p className="hero-description">
            I study Computer Science at <strong>VIT Vellore</strong>. I build web applications and explore how machine learning models perform on new data.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              View projects <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className="button button-outline" href={resume} target="_blank" rel="noreferrer">
              <FileText size={17} aria-hidden="true" /> Résumé <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="hero-socials">
              <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Github /></a>
              <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin /></a>
              <a href={email} aria-label="Email Sameer" title="Email Sameer"><Mail /></a>
            </div>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  )
}

function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work />
        <Research />

        <section id="about" className="about-section" aria-labelledby="about-heading">
          <div className="container about-layout">
            <div className="about-copy">
              <h2 id="about-heading">About me</h2>
              <p>I wrote my first lines of QBasic at 12, then picked up HTML and Java in middle school. I studied at St. Paul’s High School and Don Bosco Academy in Patna, where I competed in science and math olympiads.</p>
              <p>Now I study Computer Science at VIT Vellore. I move between hardware, theory, and software because each gives me a different way to solve practical problems.</p>
            </div>
            <div className="highlights">
              <h3>Campus & hackathon highlights</h3>
              <ul>
                {highlights.map(highlight => (
                  <li key={highlight.title}>
                    <ArrowRight size={18} aria-hidden="true" />
                    <div><h4>{highlight.title}</h4><p>{highlight.description}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="expertise" className="skills-section container" aria-labelledby="skills-heading">
          <div className="section-top">
            <h2 id="skills-heading">Technical skills</h2>
          </div>
          <div className="skills-grid">
            {skills.map(({ title, items, icon: Icon }) => (
              <article key={title} className="skill-card">
                <span className="skill-icon"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <ul className="tag-list">
                  {items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="metrics" className="milestones-section container" aria-labelledby="milestones-heading">
          <div className="section-top">
            <h2 id="milestones-heading">Milestones</h2>
          </div>
          <dl className="milestone-grid">
            {milestones.map(({ value, label, icon: Icon, href }) => (
              <div key={label} className="milestone">
                <dt>
                  <Icon size={22} aria-hidden="true" />
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={15} aria-hidden="true" /></a>
                  ) : label}
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="goals">
            <h3>2026 goals</h3>
            <ul>
              {goals.map(goal => <li key={goal}><ArrowDownRight size={17} aria-hidden="true" /> {goal}</li>)}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer" aria-labelledby="contact-heading">
        <div className="container">
          <div className="contact-content">
            <div>
              <h2 id="contact-heading">Let’s talk<span>.</span></h2>
              <p>I’m open to internships and research collaborations across software, AI, and systems.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-light" href={email}><Mail size={18} aria-hidden="true" /> Email me <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="button button-footer-outline" href={resume} target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>Sameer Kumar</span>
            <div className="social-links">
              <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
            <a className="back-to-top" href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
