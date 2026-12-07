import {
  ArrowDownRight, ArrowRight, ArrowUp, ArrowUpRight, Award, BookOpen,
  Code2, Cpu, Database, FileText, GitBranch, LayoutTemplate, Mail, MapPin, Target,
  Terminal, Trophy,
} from 'lucide-react'
import birdArt from './assets/cryptic-bird.webp'
import leetflixArt from './assets/leetflix.webp'
import portrait from './assets/sameer-kumar.webp'
import trafficArt from './assets/traffic-vision.webp'

const github = 'https://github.com/sameer-codes-ai'
const resume = 'https://drive.google.com/file/d/1zp6i1NnWe3EVhCXef1O905ne79KTeXUu/view?usp=drive_link'
const email = 'mailto:sameer9085kumar@gmail.com'

const projects = [
  {
    title: 'LeetFlix V3',
    category: 'Full-stack development',
    description: 'A streaming-inspired competitive programming platform with a quiz engine for testing your knowledge of popular TV shows.',
    tags: ['Next.js', 'NestJS', 'TypeScript', 'Firebase'],
    image: leetflixArt,
    link: 'https://leetflixv3.vercel.app/',
    action: 'Visit live site',
  },
  {
    title: 'AI Traffic Vision',
    category: 'Computer vision',
    description: 'Object detection models for Indian road traffic that placed fifth nationally at the Urban Vision AI Hackathon.',
    tags: ['YOLO', 'Deep learning', 'Python'],
    image: trafficArt,
    link: github,
    action: 'View GitHub profile',
  },
  {
    title: 'Cryptic Bird',
    category: 'Game development',
    description: 'A Java arcade game built at DevJams ’24 with token rewards powered by Solidity smart contracts on BSC.',
    tags: ['JavaFX', 'Blockchain', 'Solidity'],
    image: birdArt,
    link: `${github}/DecentralisedDreamers`,
    action: 'View source code',
  },
]

const highlights = [
  { title: 'DevJams ’24 (GDG)', description: 'Built Cryptic Bird, a blockchain-integrated arcade game.' },
  { title: 'Urban Vision Hackathon', description: 'Placed fifth nationally with an Indian traffic detection model.' },
  { title: 'ACM C2C', description: 'Built and Dockerized LeetFlix for a competitive programming event.' },
  { title: 'graVITas 2025', description: 'Volunteered at Expo 2.0, Celestia, and The Last Experiment.' },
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
  { value: '500+', label: 'DSA problems solved', icon: BookOpen },
  { value: 'Top 22%', label: 'LeetCode Weekly 503', icon: Target },
  { value: '5th of 11', label: 'Urban Vision AI Hackathon', icon: Trophy },
  { value: 'Gold medal', label: 'National Science Olympiad', icon: Award },
]

const goals = [
  'Reach a 1900+ LeetCode rating',
  'Publish AI research',
  'Win a national hackathon',
  'Build open-source projects',
]

function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header id="top" className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top" aria-label="Sameer Kumar, home">
            <span className="monogram" aria-hidden="true"><Code2 size={20} /></span>
            Sameer Kumar
          </a>
          <nav className="site-nav" aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#expertise">Skills</a>
            <a href="#metrics">Milestones</a>
          </nav>
          <a className="button button-outline header-contact" href="#contact">
            Get in touch <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero container" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Computer Science · VIT Vellore</p>
            <h1 id="hero-heading">Sameer <span>Kumar<span className="title-period">.</span></span></h1>
            <p className="hero-description">
              I build full-stack applications, train computer vision models, and compete in programming contests.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowDownRight size={18} aria-hidden="true" />
              </a>
              <a className="button button-outline" href={resume} target="_blank" rel="noreferrer">
                <FileText size={17} aria-hidden="true" /> Résumé <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="portrait">
            <div className="portrait-art">
              <div className="portrait-offset" aria-hidden="true" />
              <div className="portrait-image">
                <img src={portrait} alt="Sameer Kumar by the water" width={1080} height={1440} fetchPriority="high" />
              </div>
              <span className="portrait-cross" aria-hidden="true" />
            </div>
            <figcaption>
              <span><MapPin size={15} aria-hidden="true" /> Vellore, India</span>
              <span className="availability"><span aria-hidden="true" /> Open to opportunities</span>
            </figcaption>
          </figure>
        </section>

        <section id="work" className="work-section container" aria-labelledby="work-heading">
          <div className="section-top">
            <h2 id="work-heading">Selected work<span className="title-period">.</span></h2>
            <a className="text-link" href={github} target="_blank" rel="noreferrer">
              More on GitHub <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="project-grid">
            {projects.map(project => (
              <article key={project.title} className="project-card">
                <div className="project-art">
                  <img src={project.image} alt="" width={1000} height={667} loading="lazy" decoding="async" />
                </div>
                <div className="project-content">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="tag-list" aria-label="Technologies">
                    {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                  <a className="text-link project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`${project.action} for ${project.title}`}>
                    {project.action} <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about-section" aria-labelledby="about-heading">
          <div className="container about-layout">
            <div className="about-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> About me</p>
              <h2 id="about-heading">Hello, world<span className="title-period">.</span></h2>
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
            <h2 id="skills-heading">Technical skills<span className="title-period">.</span></h2>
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
            <h2 id="milestones-heading">Milestones<span className="title-period">.</span></h2>
          </div>
          <dl className="milestone-grid">
            {milestones.map(({ value, label, icon: Icon }) => (
              <div key={label} className="milestone">
                <Icon size={22} aria-hidden="true" />
                <dt>{label}</dt>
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
              <a href="https://www.linkedin.com/in/sameer4350" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
            <a className="back-to-top" href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
