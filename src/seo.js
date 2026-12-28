import { profile } from './content/profile.js'
import { navigation } from './content/navigation.js'

const posts = Object.values(import.meta.glob('./content/blog/*.mdx', { eager: true, import: 'meta' }))
const projects = Object.values(import.meta.glob('./content/projects/*.mdx', { eager: true, import: 'meta' }))
const descriptions = {
  '/': profile.tagline,
  '/work': 'Software engineering experience and education of ' + profile.name + '.',
  '/projects': 'Explore web applications and development projects by ' + profile.name + '.',
  '/design': 'Graphic design, digital artwork and creator visuals by ' + profile.name + '.',
  '/blog': 'Notes on development, design and creative technology by ' + profile.name + '.',
  '/resume': 'View the professional resume of ' + profile.name + '.',
  '/contact': 'Contact ' + profile.name + ' about development and design projects.',
}
export const pageRoutes = [
  ...navigation.map((item) => item.href),
  ...posts.map((item) => '/blog/' + item.slug),
  ...projects.map((item) => '/projects/' + item.slug),
]
export function getPageMeta(pathname, origin) {
  const path = pathname.replace(/\/$/, '') || '/'
  const [, section, slug] = path.split('/')
  const post = section === 'blog' && slug ? posts.find((item) => item.slug === slug) : null
  const project = section === 'projects' && slug ? projects.find((item) => item.slug === slug) : null
  const page = navigation.find((item) => item.href === path)
  const title = path === '/' ? profile.name + ' — Developer & Designer' : (post?.title || project?.title || page?.label || 'Resume') + ' — ' + profile.name
  const description = post?.description || project?.description || descriptions[path] || descriptions['/']
  const url = origin ? origin.replace(/\/$/, '') + (path === '/' ? '/' : path) : ''
  const image = origin ? origin.replace(/\/$/, '') + '/assets/og-card.png' : ''
  const noindex = Boolean(post?.demo || !pageRoutes.includes(path))
  const structured = path === '/'
    ? { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: 'Developer and Designer', url, sameAs: profile.socials.filter((item) => item.href.startsWith('https://')).map((item) => item.href) }
    : { '@context': 'https://schema.org', '@type': post ? 'BlogPosting' : 'WebPage', headline: title, description, url, ...(post ? { author: { '@type': 'Person', name: profile.name } } : {}) }
  const entries = [
    ['name', 'description', description], ['name', 'robots', noindex ? 'noindex, follow' : 'index, follow'],
    ['property', 'og:type', post ? 'article' : 'website'], ['property', 'og:title', title],
    ['property', 'og:description', description], ['property', 'og:site_name', profile.name + ' Portfolio'],
    ['name', 'twitter:card', 'summary'], ['name', 'twitter:title', title], ['name', 'twitter:description', description],
    ...(url ? [['property', 'og:url', url], ['property', 'og:image', image], ['name', 'twitter:image', image]] : []),
  ]
  return { title, url, entries, structured, noindex }
}
