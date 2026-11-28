export interface Award {
  org: string
  title: string
  note?: string
}
export interface CertGroup {
  title: string
  items: string[]
}

export const awards: Award[] = [
  { org: 'Comcast', title: 'Pinnacle Award' },
  { org: 'Comcast', title: 'Spotlight Award' },
  { org: 'Infosys', title: 'Rising Star – ENG-FS DU', note: 'Q3–Q4 FY22' },
  { org: 'Infosys', title: 'Platinum Club', note: 'Top 3%' },
  { org: 'Infosys', title: 'Outstanding Performance recognition' },
]

export const certifications: CertGroup[] = [
  {
    title: 'Completed certifications',
    items: [
      'Oracle Certified Java SE 8 Developer',
      'Infosys Certified Application Security Specialist',
      'Security Testing Professional',
      'Open Chain Practitioner',
      'Global Agile Developer',
      'Quality Certified Engineer',
      'Selenium Basic Automation Tester',
      'Selenium with Python Automation Tester',
      'Associate in Ansible Automation',
    ],
  },
  {
    title: 'Training and learning',
    items: [
      'Google AI Fundamentals',
      'Google Agent Development Kit (ADK), 40+ hours via Comcast SkillWise',
      'Python Intermediate',
      'React workshops',
    ],
  },
  {
    title: 'In progress / planned',
    items: ['Preparing for Microsoft Azure AI-900'],
  },
]
