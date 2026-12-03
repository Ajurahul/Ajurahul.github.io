import { skills } from '../data/skills'
import { ChipRows, Section } from '../components/ui'

export default function Skills() {
  return (
    <Section id="skills" title="Skills" lede="Technical skills and tools I use day to day, grouped by area.">
      <ChipRows groups={skills} label="Technical skills by area" />
    </Section>
  )
}
