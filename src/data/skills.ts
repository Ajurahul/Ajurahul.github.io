import type { SkillGroup } from './types'

export const skills: SkillGroup[] = [
  { title: 'Languages', items: ['Java (8, 11+, 21)', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
  {
    title: 'Backend',
    items: ['Spring Boot', 'Spring MVC', 'Spring Data', 'Hibernate / JPA', 'REST APIs', 'Microservices', 'FastAPI'],
  },
  {
    title: 'AI & Intelligent Systems',
    items: [
      'Google ADK', 'AI Agents', 'LLM Integration', 'RAG Concepts', 'OpenSearch', 'BM25',
      'Vector Search', 'Embeddings', 'Hybrid Search', 'Reciprocal Rank Fusion',
    ],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS (EC2, S3, Lambda, CodePipeline)', 'Docker', 'Terraform', 'Jenkins', 'Maven', 'Git', 'GitHub'],
  },
  {
    title: 'Testing',
    items: ['JUnit 5', 'Mockito', 'AssertJ', 'WireMock', 'Tavern', 'Selenium', 'Unit, integration and API testing'],
  },
  { title: 'Databases & Search', items: ['Oracle', 'DB2', 'MySQL', 'OpenSearch', 'Liquibase'] },
  { title: 'Frontend', items: ['React', 'Next.js', 'Angular', 'HTML', 'CSS', 'JavaScript', 'JSP', 'jQuery'] },
  {
    title: 'Observability & Security',
    items: ['Datadog', 'Application Security', 'FOSS Vulnerability Remediation', 'Fortify', 'Nexus', 'AWS logs and alarms'],
  },
]
