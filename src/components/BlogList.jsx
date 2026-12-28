import { useMemo, useState } from 'react'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from './SectionHeading.jsx'

const posts = Object.values(import.meta.glob('../content/blog/*.mdx', { eager: true, import: 'meta' }))
  .sort((a, b) => new Date(b.date) - new Date(a.date))

export default function BlogList({ all = false, showAction = true }) {
  const [category, setCategory] = useState('All')
  const [showAll, setShowAll] = useState(false)
  const categories = useMemo(() => {
    const tags = [...new Set(posts.flatMap((post) => post.tags ?? []))]
    return ['All', ...tags]
  }, [])
  const filteredPosts = category === 'All' ? posts : posts.filter((post) => post.tags?.includes(category))
  const limit = all && !showAll && category === 'All' ? 8 : filteredPosts.length

  if (posts.length === 0) return <p className="empty-content">No articles published yet.</p>

  return (
    <section className="content-section" id="blog">
      <SectionHeading action={showAction ? 'Show all blogs' : undefined} to="/blog">Blog</SectionHeading>
      {all && <div className="blog-filters" aria-label="Filter posts by category">
        {categories.map((tag) => {
          const count = tag === 'All' ? posts.length : posts.filter((post) => post.tags?.includes(tag)).length
          return <button type="button" key={tag} className={category === tag ? 'filter-chip active' : 'filter-chip'} aria-pressed={category === tag} onClick={() => { setCategory(tag); setShowAll(false) }}>{tag}<span>{count}</span></button>
        })}
      </div>}
      <div className="article-list">
        {filteredPosts.slice(0, all ? limit : 3).map((post) => (
          <article className="article-row" key={post.slug}>
            <div className="article-copy">
              <Link className="article-title" to={`/blog/${post.slug}`}>{post.title}</Link> {post.demo && <span className="demo-label">Demo</span>}
              <p>{post.description}</p>
              {all && <div className="article-tags">{post.tags?.map((tag) => <span key={tag}>{tag}</span>)}</div>}
            </div>
            <div className="article-meta"><span><CalendarDays size={13} />{post.date}</span><Link className="read-link" to={`/blog/${post.slug}`}>Read more<ArrowUpRight size={13} /></Link></div>
          </article>
        ))}
      </div>
      {all && category === 'All' && filteredPosts.length > 8 && <button className="inline-more show-more" type="button" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show less' : `${filteredPosts.length - 8} Show all`}<ArrowUpRight size={14} /></button>}
    </section>
  )
}
