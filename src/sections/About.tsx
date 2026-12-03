import { profile } from '../data/profile'
import { asset } from '../lib/asset'
import { Section } from '../components/ui'

export default function About() {
  const rows = profile.facts
  return (
    <Section id="about" title="About">
      <div className="grid gap-10 md:grid-cols-[280px_1fr] md:gap-14">
        <img
          src={asset('images/portrait.webp')}
          alt="Aju K in a navy shirt, seated at a desk"
          width={720}
          height={900}
          loading="lazy"
          className="aspect-[4/5] w-full max-w-xs rounded-xl border border-line object-cover md:max-w-none"
        />
        <div>
          <div className="max-w-[68ch] space-y-5 text-lg leading-relaxed text-fg/90">
            {profile.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <dl className="mt-10 max-w-[68ch] divide-y divide-line border-y border-line">
            {rows.map((r) => (
              <div key={r.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3 sm:grid-cols-[8rem_1fr]">
                <dt className="text-muted">{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-10 text-lg font-semibold">Education</h3>
          <p className="mt-2 max-w-[68ch] text-fg/90">{profile.education}</p>
        </div>
      </div>
    </Section>
  )
}
