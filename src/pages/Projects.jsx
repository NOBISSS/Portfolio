import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import ProjectList from '../components/ProjectList.jsx'
import ProjectCover from '../components/ProjectCover.jsx'

const projects = Object.values(import.meta.glob('../content/projects/*.mdx', { eager: true }))

export function ProjectsIndex() {
  return (
    <main className="subpage">
      <Link className="back-link" to="/"><ArrowLeft size={14} />Home</Link>
      <p className="eyebrow">Case studies &amp; products</p>
      <h1 className="subpage-title">Projects<span>.</span></h1>
      <p className="subpage-intro">A few products and experiments I’ve shipped.</p>
      <ProjectList all />
    </main>
  )
}

export function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.meta.slug === slug)
  if (!project) return <main className="subpage"><h1 className="subpage-title">Project not found.</h1><Link to="/projects">Back to projects</Link></main>
  const { meta, default: Body } = project
  return (
    <main className="subpage detail-page">
      <Link className="back-link" to="/projects"><ArrowLeft size={14} />All Projects</Link>
      <p className="eyebrow">Project notes</p>
      <h1 className="subpage-title">{meta.title}<span>.</span></h1>
      <p className="subpage-intro">{meta.description}</p>
      {meta.image && <div className="detail-cover"><img src={meta.image} alt={`${meta.title} project`} /></div>}
      {!meta.image && <div className="project-detail-cover" data-reveal><ProjectCover project={meta} /></div>}
      <article className="prose-copy"><Body /></article>
      <div className="tag-list project-detail-tags">{meta.tags?.map((tag) => <span key={tag}>{tag}</span>)}</div>
      {meta.href && <a className="button button-secondary source-button" href={meta.href} target="_blank" rel="noreferrer">Visit project<ArrowUpRight size={14} /></a>}
    </main>
  )
}
