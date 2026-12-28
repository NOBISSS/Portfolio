import { ArrowDownToLine, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../content/profile.js'

export default function Resume() {
  return <main className="subpage resume-page">
    <Link className="back-link" to="/"><ArrowLeft size={14} />Home</Link>
    <h1 className="subpage-title">Resume<span>.</span></h1>
    <p className="subpage-intro">View and download my resume.</p>
    <div className="resume-card"><img src={profile.avatar} alt="" /><div><h2>{profile.name}</h2><p>{profile.role}</p></div><a className="button button-primary" href={profile.resumeDownload} download="Parth-Chauhan-Resume.pdf"><ArrowDownToLine size={15} />Download PDF</a></div>
    <iframe className="resume-viewer" src={profile.resumePreview} title="Parth Chauhan resume PDF" />
    <a className="inline-more" href={profile.resumePreview} target="_blank" rel="noreferrer">Open PDF in a new tab</a>
  </main>
}
