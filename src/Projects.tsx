import { useState } from 'react'
import { ArrowUpRight, Github, Globe, Trophy } from 'lucide-react'
import {
  engineeringProjects, featuredProjects, github, researchProjects,
  type EngineeringProject, type FeaturedProject, type Project,
} from './portfolio'

function ProjectInfo({ project }: { project: Project }) {
  const { title, description, tags, finding, repository, live, resource } = project
  return (
    <>
      <h3>{title}</h3>
      <p className="project-description">{description}</p>
      {finding && <p className="finding">{finding}</p>}
      <ul className="tag-list" aria-label="Technologies">
        {tags.map(tag => <li key={tag}>{tag}</li>)}
      </ul>
      {(live || repository || resource) && (
        <div className="project-links">
          {live && (
            <a className="demo-link" href={live} target="_blank" rel="noreferrer" aria-label={`Live demo of ${title}`}>
              <Globe size={16} aria-hidden="true" /> Live demo <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {repository && (
            <a href={`${github}/${repository}`} target="_blank" rel="noreferrer" aria-label={`Source code for ${title} on GitHub`}>
              <Github size={16} aria-hidden="true" /> Source code
            </a>
          )}
          {resource && (
            <a href={resource.href} target="_blank" rel="noreferrer" aria-label={`${resource.label} for ${title}`}>
              {resource.label} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </>
  )
}

function FeaturedCard({ project }: { project: FeaturedProject }) {
  const cover = <img src={project.image} alt="" width={1000} height={667} decoding="async" />
  return (
    <article className="featured-card">
      <div className="project-art">
        {project.live ? (
          <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Launch ${project.title}`}>{cover}</a>
        ) : cover}
        {project.live && <span className="badge"><span /> Live</span>}
        {project.award && <span className="badge"><Trophy size={14} aria-hidden="true" /> {project.award}</span>}
      </div>
      <div className="project-content">
        <p className="category">{project.category}</p>
        <ProjectInfo project={project} />
      </div>
    </article>
  )
}

function ProjectRow({ project }: { project: EngineeringProject }) {
  return (
    <article className="project-row">
      <span className="project-icon" aria-hidden="true">
        {'thumbnail' in project
          ? <img src={project.thumbnail} alt="" loading="lazy" />
          : <project.icon size={23} />}
      </span>
      <div className="project-content">
        <ProjectInfo project={project} />
      </div>
    </article>
  )
}

const filters = {
  'All': () => true,
  'Live': (project: Project) => !!project.live,
  'Public code': (project: Project) => !!project.repository,
}
type Filter = keyof typeof filters

export function Work() {
  const [filter, setFilter] = useState<Filter>('All')
  const featured = featuredProjects.filter(filters[filter])
  const other = engineeringProjects.filter(filters[filter])

  return (
    <section id="work" className="work-section container" aria-labelledby="work-heading">
      <div className="section-top">
        <h2 id="work-heading">Selected work</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {(Object.keys(filters) as Filter[]).map(name => (
            <button key={name} type="button" aria-pressed={name === filter} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <span className="sr-only" role="status">{featured.length + other.length} projects shown</span>
      <div className="featured-grid">
        {featured.map(project => <FeaturedCard key={project.title} project={project} />)}
      </div>
      {other.length > 0 && (
        <div className="project-list">
          {other.map(project => <ProjectRow key={project.title} project={project} />)}
        </div>
      )}
      <a className="github-link" href={github} target="_blank" rel="noreferrer">
        More on GitHub <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </section>
  )
}

export function Research() {
  return (
    <section id="research" className="research-section container" aria-labelledby="research-heading">
      <div className="section-top">
        <h2 id="research-heading">Research</h2>
      </div>
      <div className="research-grid">
        {researchProjects.map(project => (
          <article key={project.title} className="project-content">
            <p className="category">{project.category}</p>
            <ProjectInfo project={project} />
          </article>
        ))}
      </div>
    </section>
  )
}
