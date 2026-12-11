export type Category = 'Backend Engineering' | 'AI Engineering' | 'Cloud & DevOps' | 'Developer Tools'

export interface DiagramNode {
  id: string
  label: string
  detail: string
}
export interface DiagramStage {
  label: string
  nodes: DiagramNode[]
}
export interface Diagram {
  title: string
  stages: DiagramStage[]
}

export interface Project {
  id: string
  name: string
  image: string
  imageAlt: string
  org: string
  period?: string
  tagline: string
  categories: Category[]
  summary: string
  problem: string
  approach: string
  contributions: string[]
  stack: string[]
  diagram?: Diagram
}

export interface ExperienceDetail {
  title: string
  period: string
  text: string
  bullets?: string[]
  tech?: string[]
  projectId?: string
}
export interface ExperienceEntry {
  company: string
  role: string
  period: string
  location?: string
  summary: string
  highlights: string[]
  details: ExperienceDetail[]
}

export interface SkillGroup {
  title: string
  items: string[]
}
