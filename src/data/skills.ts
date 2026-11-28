import type { SkillGroup } from './types'

export const skills: SkillGroup[] = [
  { title: 'Languages', items: ['Java', 'Python', 'JavaScript', 'SQL'] },
  {
    title: 'Backend',
    items: ['Java 21', 'Spring Boot', 'Spring MVC', 'REST APIs', 'Microservices', 'Domain-Driven Design', 'FastAPI'],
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
    items: ['JUnit 5', 'Mockito', 'WireMock', 'Tavern', 'Selenium', 'Integration Testing'],
  },
  { title: 'Databases & Search', items: ['Oracle', 'DB2', 'MySQL', 'OpenSearch', 'Liquibase'] },
  { title: 'Frontend', items: ['React', 'Next.js', 'Angular', 'HTML', 'CSS', 'JavaScript', 'JSP', 'jQuery'] },
  {
    title: 'Observability & Security',
    items: ['Datadog', 'Application Security', 'FOSS Vulnerability Remediation', 'Fortify', 'Nexus', 'SonarQube'],
  },
]
