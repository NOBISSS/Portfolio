import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, CalendarDays, Share2 } from 'lucide-react'
import BlogList from '../components/BlogList.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import BlogReaderTools, { defaultReaderSizes } from '../components/BlogReaderTools.jsx'

const posts = Object.values(import.meta.glob('../content/blog/*.mdx', { eager: true }))
  .sort((a, b) => new Date(b.meta.date) - new Date(a.meta.date))

export function BlogIndex() {
  return (
    <main className="subpage">
      <Link className="back-link" to="/"><ArrowLeft size={14} />Home</Link>
      <p className="eyebrow">Thoughts &amp; tutorials</p>
      <h1 className="subpage-title">Blog<span>.</span></h1>
      <p className="subpage-intro">Thoughts, tutorials, and insights on engineering and programming.</p>
      <BlogList all showAction={false} />
    </main>
  )
}

export function BlogDetail() {
  const { slug } = useParams()
  const post = posts.find((item) => item.meta.slug === slug)
  const [sizes, setSizes] = useState(defaultReaderSizes)
  const [shareLabel, setShareLabel] = useState('Share')
  const articleStyle = useMemo(() => ({
    '--reader-body-size': `${sizes.body}px`, '--reader-h1-size': `${sizes.h1}px`,
    '--reader-h2-size': `${sizes.h2}px`, '--reader-h3-size': `${sizes.h3}px`,
  }), [sizes])
  if (!post) return <main className="subpage"><h1 className="subpage-title">Post not found.</h1><Link to="/blog">Back to blog</Link></main>
  const { meta, default: Body } = post
  const related = posts.filter((item) => item.meta.slug !== slug && item.meta.tags?.some((tag) => meta.tags?.includes(tag))).slice(0, 3)
  const shareArticle = async () => {
    try {
      if (navigator.share) await navigator.share({ title: meta.title, url: window.location.href })
      else { await navigator.clipboard.writeText(window.location.href); setShareLabel('Copied!'); window.setTimeout(() => setShareLabel('Share'), 1800) }
    } catch { /* A dismissed native share sheet needs no feedback. */ }
  }

  return (
    <main className="subpage detail-page" style={articleStyle}>
      <Link className="back-link" to="/blog"><ArrowLeft size={14} />Back to Blog</Link>
      {meta.demo && <p className="demo-label">Demo article</p>}
      <h1 className="subpage-title article-detail-title">{meta.title}</h1>
      <p className="subpage-intro">{meta.description}</p>
      <div className="post-byline"><div className="post-date"><CalendarDays size={18} />{meta.date}</div><div className="post-actions"><BlogReaderTools title={meta.title} sizes={sizes} setSizes={setSizes} /><button className="article-share" onClick={shareArticle}><Share2 size={15} />{shareLabel}</button></div></div>
      <article className="prose-copy blog-article"><Body /></article>
      {meta.href && <a className="button button-secondary source-button" href={meta.href} target="_blank" rel="noreferrer">Read the full article<ArrowUpRight size={14} /></a>}
      {related.length > 0 && <section className="content-section related-posts"><SectionHeading>Related Posts</SectionHeading><div className="article-list">{related.map((item) => <article className="article-row" key={item.meta.slug}><div className="article-copy"><Link className="article-title" to={`/blog/${item.meta.slug}`}>{item.meta.title}</Link><p>{item.meta.description}</p></div><Link className="read-link" to={`/blog/${item.meta.slug}`}>Read more<ArrowUpRight size={13} /></Link></article>)}</div></section>}
    </main>
  )
}
