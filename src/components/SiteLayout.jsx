import { useSmoothScroll } from '../motion/useSmoothScroll.js'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Github, Instagram, Linkedin, Mail, Moon, Sun, Menu, X, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { footerLinks, navigation } from '../content/navigation.js'
import { profile } from '../content/profile.js'
import IntroLoader from './IntroLoader.jsx'
import MotionFrame from './MotionFrame.jsx'
import SiteSearch from './SiteSearch.jsx'

const icons = { Github, LinkedIn: Linkedin, Email: Mail, Instagram }

export function Header() {
  const { pathname } = useLocation()
  const [light, setLight] = useState(() => (() => { try { return typeof window !== 'undefined' && localStorage.getItem('theme') === 'light' } catch { return false } })())
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
    try { localStorage.setItem('theme', light ? 'light' : 'dark') } catch { /* Storage may be unavailable. */ }
  }, [light])
  useEffect(() => { setMenuOpen(false); setSearchOpen(false) }, [pathname])
  useEffect(() => {
    const handleKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setMenuOpen(false)
        setSearchOpen((open) => !open)
      }
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])
  return <>
    <header className="site-header">
      <Link className="wordmark" to="/" aria-label={profile.name + ' home'}><img src={profile.avatar} alt="" /><span>parth<span className="wordmark-dot">.</span></span></Link>
      <nav id="main-navigation" className={'top-nav' + (menuOpen ? ' is-open' : '')} aria-label="Main navigation">
        {navigation.map((item) => <NavLink key={item.href} end={item.href === '/'} to={item.href} onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{item.label}</NavLink>)}
      </nav>
      <div className="header-actions">
        <button className="header-icon" onClick={() => setSearchOpen(true)} aria-label="Search portfolio" title="Search (Ctrl K)"><Search size={17} /></button>
        <button className="theme-toggle" onClick={() => setLight(!light)} aria-label={'Switch to ' + (light ? 'dark' : 'light') + ' mode'} title="Toggle theme">{light ? <Moon size={16} /> : <Sun size={16} />}</button>
        <button className="header-icon menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
      </div>
    </header>
    {searchOpen && <SiteSearch onClose={() => setSearchOpen(false)} />}
  </>
}

export function SocialLinks({ compact = false }) {
  return <div className={compact ? 'social-links compact' : 'social-links'} aria-label="Social links">
    {profile.socials.map((item) => {
      const Icon = icons[item.label]
      return <a key={item.label} href={item.href} aria-label={item.label} title={item.label} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{Icon ? <Icon size={compact ? 16 : 18} strokeWidth={1.8} /> : <span className="social-letter">{item.short}</span>}</a>
    })}
  </div>
}

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-columns"><div><p className="footer-label">Navigate</p><div className="footer-links">{[...navigation, ...footerLinks].map((item) => <Link key={item.href} to={item.href}>{item.label}</Link>)}</div></div><div><p className="footer-label">Connect</p><SocialLinks compact /></div></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><a className="read-link" href={'mailto:' + profile.email}>{profile.email}</a></div>
  </footer>
}

export default function SiteLayout({ children }) {
  useSmoothScroll()
  return <><IntroLoader /><div className="page-shell"><Header /><MotionFrame>{children}</MotionFrame><Footer /></div></>
}
