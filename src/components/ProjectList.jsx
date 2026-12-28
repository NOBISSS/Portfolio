import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionHeading from './SectionHeading.jsx'
import ProjectCover from './ProjectCover.jsx'
import { useCardTilt } from '../motion/useCardTilt.js'

const projects = Object.values(import.meta.glob('../content/projects/*.mdx', { eager: true, import: 'meta' }))
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))

function ProjectCard({ project }) {
  const tilt = useCardTilt()
  return <Link className="project-card creative-project-card" to={'/projects/' + project.slug} {...tilt} data-reveal>
    {project.image ? <div className="project-image"><img src={project.image} alt="" /></div> : <ProjectCover project={project} />}
    <div className="project-card-copy"><div className="project-card-heading"><h3>{project.title}</h3><ArrowUpRight size={17} /></div>
      <p>{project.description}</p><div className="tag-list">{project.tags?.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}</div></div>
  </Link>
}

export default function ProjectList({ all = false }) {
  const [category, setCategory] = useState('All projects')
  const categories = ['All projects', ...new Set(projects.map((project) => project.category).filter(Boolean))]
  const filtered = category === 'All projects' ? projects : projects.filter((project) => project.category === category)
  return <section className="content-section" id="projects">
    <SectionHeading action={!all ? 'Show all projects' : undefined} to="/projects">Projects</SectionHeading>
    {all && <div className="gallery-filters" aria-label="Filter projects">{categories.map((item) => <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>}
    <div className="project-grid">{(all ? filtered : projects.slice(0, 4)).map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
  </section>
}
