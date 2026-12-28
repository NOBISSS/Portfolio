import { ArrowDown, ArrowUpRight, FileText, Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../content/profile.js'
import { designs, instagramUrl } from '../content/designs.js'
import ExperienceList from '../components/ExperienceList.jsx'
import ProjectList from '../components/ProjectList.jsx'
import BlogList from '../components/BlogList.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import SpotifyStatus from '../components/SpotifyStatus.jsx'
import { SocialLinks } from '../components/SiteLayout.jsx'

export default function Home() {
  const [firstName, ...restOfName] = profile.name.split(' ')
  return <main className="creative-home">
    <section className="creative-hero">
      <div className="hero-copy">
        <p className="creative-kicker" data-hero-enter><i /> developer &amp; designer</p>
        <h1 data-hero-enter>{firstName}<br />{restOfName.join(' ')}<span>.</span></h1>
        <p className="hero-description" data-hero-enter>{profile.tagline}</p>
        <div className="hero-actions" data-hero-enter><Link className="button button-primary" to="/resume"><FileText size={16} />Resume / CV</Link><Link className="button button-secondary" to="/contact">Get in touch<ArrowUpRight size={15} /></Link></div>
        <div data-hero-enter><SocialLinks /><SpotifyStatus /></div>
      </div>
      <div className="hero-art" data-hero-enter>
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-art-inner"><img src={profile.avatar} alt={profile.name + ' cartoon portrait'} /></div>
        <span className="hero-art-label">PC / STUDIO</span><span className="hero-art-number">01 — 02</span>
      </div>
      <a className="hero-scroll" href="#projects"><ArrowDown size={14} />Explore the work</a>
    </section>
    <section className="content-section" id="experience" data-reveal><SectionHeading action="View work" to="/work">Experience</SectionHeading><ExperienceList /></section>
    <ProjectList />
    <BlogList />
    <section className="content-section" data-reveal><SectionHeading>Skills</SectionHeading><div className="tag-list skill-list">{profile.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></section>
    <section className="content-section home-gallery" data-reveal><SectionHeading action="View gallery" to="/design">Graphic design</SectionHeading>
      <div className="home-art-strip">{[designs[0], designs[2], designs[7]].map((design) => <Link to="/design" key={design.image}><img src={design.image} alt={design.title} loading="lazy" /></Link>)}</div>
      <a className="inline-more" href={instagramUrl} target="_blank" rel="noreferrer"><Instagram size={15} />Follow @p4rth_gfx<ArrowUpRight size={14} /></a>
    </section>
  </main>
}
