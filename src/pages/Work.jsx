import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import ExperienceList from '../components/ExperienceList.jsx'
import { education } from '../content/experience.js'
import SectionHeading from '../components/SectionHeading.jsx'

export default function Work() {
  return <main className="subpage">
    <Link className="back-link" to="/"><ArrowLeft size={14} />Home</Link>
    <h1 className="subpage-title">Work Experience<span>.</span></h1>
    <section className="content-section"><ExperienceList all detailed /></section>
    <section className="content-section"><SectionHeading>Education</SectionHeading>
      {education.map((item) => <article className="education-row" key={item.degree}><div><h3>{item.degree}</h3><p>{item.institution}</p></div><span>{item.dates}</span></article>)}
    </section>
  </main>
}
