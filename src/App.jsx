import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import SiteLayout from './components/SiteLayout.jsx'
import PageMetadata from './components/PageMetadata.jsx'
import Home from './pages/Home.jsx'
import Resume from './pages/Resume.jsx'
import { BlogDetail, BlogIndex } from './pages/Blog.jsx'
import Work from './pages/Work.jsx'
import { ProjectDetail, ProjectsIndex } from './pages/Projects.jsx'
import DesignGallery from './pages/DesignGallery.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return <><PageMetadata /><SiteLayout><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/work" element={<Work />} />
    <Route path="/projects" element={<ProjectsIndex />} />
    <Route path="/projects/:slug" element={<ProjectDetail />} />
    <Route path="/blog" element={<BlogIndex />} />
    <Route path="/blog/:slug" element={<BlogDetail />} />
    <Route path="/resume" element={<Resume />} />
    <Route path="/design" element={<DesignGallery />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></SiteLayout></>
}
