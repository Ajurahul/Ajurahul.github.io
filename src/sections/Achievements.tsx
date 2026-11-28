import { Award } from 'lucide-react'
import { awards, certifications } from '../data/recognition'
import { ChipRows, Section } from '../components/ui'

const orgs = Array.from(new Set(awards.map((a) => a.org)))

export default function Achievements() {
  return (
    <Section
      id="achievements"
      title="Achievements"
      lede="Recognition from Comcast and Infosys, and the certifications and training behind my work."
    >
      <h3 className="text-lg font-semibold">Awards and recognition</h3>
      <dl aria-label="Awards by organization" className="mt-4 divide-y divide-line border-y border-line">
        {orgs.map((org) => (
          <div key={org} className="grid gap-3 py-5 md:grid-cols-[14rem_1fr] md:gap-8">
            <dt className="font-medium">{org}</dt>
            <dd>
              <ul className="space-y-3">
                {awards
                  .filter((a) => a.org === org)
                  .map((a) => (
                    <li key={a.title} className="flex items-start gap-3">
                      <Award aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
                      <span>
                        {a.title}
                        {a.note && <span className="block text-sm text-muted">{a.note}</span>}
                      </span>
                    </li>
                  ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-14 text-lg font-semibold">Certifications, training and preparation</h3>
      <div className="mt-4">
        <ChipRows groups={certifications} label="Certifications and training" />
      </div>
    </Section>
  )
}
