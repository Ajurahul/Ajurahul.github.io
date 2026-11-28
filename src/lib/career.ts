export interface Span {
  label: string
  months: number
}

const monthsBetween = (from: Date, to: Date): number =>
  (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth()) + 1

/** Proportional career spans, computed from the dates on the resume. */
export const careerSpans = (): Span[] => [
  { label: 'Infosys', months: monthsBetween(new Date(2021, 0, 1), new Date(2024, 8, 1)) },
  { label: 'Comcast / Sky', months: monthsBetween(new Date(2024, 9, 1), new Date()) },
]
