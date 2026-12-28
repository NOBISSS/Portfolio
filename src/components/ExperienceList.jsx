import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { experience } from '../content/experience.js'

export default function ExperienceList({ all = false, detailed = false }) {
  const entries = all ? experience : experience.slice(0, 3)
  return <div className="experience-list">{entries.map((job) => <article className="experience-row" key={job.company}>
    <div className={`company-mark mark-${job.mark.toLowerCase()}`} aria-hidden="true">{job.mark}</div>
    <div className="experience-main"><div className="experience-title"><h3>{job.company}</h3>{job.status && <span className="status-pill"><i />{job.status}</span>}</div><p>{job.title}</p></div>
    <div className="experience-meta">{job.dates && <span>{job.dates}</span>}{job.location && <span>{job.location}</span>}</div>
    {!detailed && <Link className="row-arrow" to="/work" aria-label={`View ${job.company} experience`}><ArrowUpRight size={15} /></Link>}
    {detailed && (job.tools?.length > 0 || job.highlights?.length > 0) && <div className="experience-details">
      {job.tools?.length > 0 && <div><h4>Technologies &amp; tools</h4><div className="tag-list">{job.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>}
      {job.highlights?.length > 0 && <div><h4>What I worked on</h4><ul>{job.highlights.map((item) => <li key={item}>{item}</li>)}</ul></div>}
    </div>}
  </article>)}</div>
}
