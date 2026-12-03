import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skills } from '../data/skills'
import type { Route } from './routes'

export interface PageMeta {
  title: string
  description: string
  path: string // path below the site root, e.g. "" or "projects/logiq/"
  noindex?: boolean
  jsonLd: object[]
}

const site = profile.site.replace(/\/$/, '')
export const absolute = (path: string): string => `${site}/${path}`
export const ogImage = absolute('images/og-image.png')
export const ogImageAlt = 'Aju K – Senior Backend Software Engineer (Java, Spring Boot, Microservices)'

const trim = (text: string, max: number): string => {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

const person = {
  '@type': 'Person',
  '@id': `${site}/#person`,
  name: profile.name,
  url: `${site}/`,
  image: absolute('images/portrait.webp'),
  email: `mailto:${profile.email}`,
  jobTitle: 'Development Engineer 2',
  description: profile.tagline,
  worksFor: { '@type': 'Organization', name: 'Comcast', department: 'Sky (Comcast India Engineering Center)' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Kumaraguru College of Technology' },
  address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressCountry: 'IN' },
  knowsAbout: Array.from(new Set(skills.flatMap((g) => g.items))),
  sameAs: [profile.github, profile.linkedin],
}

export function metaFor(route: Route): PageMeta {
  if (route.name === 'project') {
    const p = projects.find((x) => x.id === route.id)
    if (p) {
      const path = `projects/${p.id}/`
      return {
        title: trim(`${p.name}: ${p.tagline} | Aju K`, 62),
        description: trim(`${p.name} (${p.org}). ${p.summary} Built with ${p.stack.slice(0, 5).join(', ')}.`, 158),
        path,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Aju K', item: `${site}/` },
              { '@type': 'ListItem', position: 2, name: 'Projects', item: `${site}/#projects` },
              { '@type': 'ListItem', position: 3, name: p.name, item: absolute(path) },
            ],
          },
        ],
      }
    }
  }
  if (route.name === 'notfound') {
    return { title: 'Page not found | Aju K', description: 'This page does not exist.', path: '404.html', noindex: true, jsonLd: [] }
  }
  return {
    title: 'Aju K – Senior Backend Software Engineer | Java, Spring Boot',
    description:
      'Aju K is a senior backend software engineer in Chennai with 5+ years building Java 21, Spring Boot and AWS microservices for Sky UK and Sky Italy, plus AI tools.',
    path: '',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: `${site}/`,
        name: 'Aju K – Senior Backend Software Engineer',
        inLanguage: 'en',
        mainEntity: person,
      },
      { '@context': 'https://schema.org', '@type': 'WebSite', url: `${site}/`, name: 'Aju K', inLanguage: 'en' },
    ],
  }
}
