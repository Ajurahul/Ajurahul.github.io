import { Check, Copy, Download, Eye, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data/profile'
import { asset } from '../lib/asset'
import { useCopy } from '../hooks/useCopy'
import { btnClass, ButtonLink, Section } from '../components/ui'

export default function Contact() {
  const { copied, copy } = useCopy(profile.email)
  const links = [
    { icon: Phone, label: profile.phone, href: profile.phoneHref },
    { icon: Github, label: 'github.com/Ajurahul', href: profile.github },
    { icon: Linkedin, label: 'LinkedIn profile', href: profile.linkedin },
  ]
  return (
    <Section id="contact" title="Contact">
      <div className="border-t border-line pt-10">
        <p className="max-w-2xl text-2xl font-medium leading-snug sm:text-3xl">
          Hiring for Java full-stack or Agentic AI engineering roles? Let’s talk.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={`mailto:${profile.email}`} variant="primary">
            <Mail aria-hidden className="size-4" />
            {profile.email}
          </ButtonLink>
          <button type="button" onClick={copy} className={btnClass('secondary')}>
            {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
            {copied ? 'Email copied' : 'Copy email'}
          </button>
          <ButtonLink href={asset(profile.resumePath)} download>
            <Download aria-hidden className="size-4" />
            Download resume
          </ButtonLink>
          <ButtonLink href={asset(profile.cvViewPath)}>
            <Eye aria-hidden className="size-4" />
            View CV
          </ButtonLink>
          <ButtonLink href={asset(profile.cvDownloadPath)} download>
            <Download aria-hidden className="size-4" />
            Download CV
          </ButtonLink>
        </div>
        <span role="status" className="sr-only">
          {copied ? 'Email address copied to clipboard' : ''}
        </span>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {links.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-3 text-muted transition-colors hover:text-fg"
              >
                <Icon aria-hidden className="size-5 shrink-0" />
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex items-center gap-3 text-sm text-muted">
          <MapPin aria-hidden className="size-5 shrink-0" />
          {profile.location}
        </p>
      </div>
    </Section>
  )
}
