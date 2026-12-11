import type { Category, Project } from './types'

export const categories: Category[] = ['Backend Engineering', 'AI Engineering', 'Cloud & DevOps', 'Developer Tools']

export const projects: Project[] = [
  {
    id: 'logiq',
    name: 'LogIQ',
    image: 'images/projects/logiq-cover.png',
    imageAlt: 'Telemetry streams converge through an analytical lens on an amber incident signal.',
    org: 'Internal engineering platform',
    tagline: 'Observability and incident analysis',
    categories: ['AI Engineering', 'Developer Tools'],
    summary:
      'Retrieves, analyzes and correlates Datadog logs and traces to assist incident investigation and root-cause analysis.',
    problem:
      'Investigating an incident means pulling logs and traces from Datadog and correlating them by hand. LogIQ automates that retrieval and analysis so engineers start from structured findings.',
    approach:
      'A modular Python / FastAPI backend fetches and analyzes Datadog data. Long investigations run as background jobs and stream progress to a React / Next.js interface over Server-Sent Events. AI agent workflows built with Google ADK and LLM services add investigation support.',
    contributions: [
      'Built the FastAPI backend as DatadogTraceService, LogFetcher, LogAnalyzer and HTMLFormatter components.',
      'Implemented asynchronous background processing for long-running investigations and SSE for real-time progress.',
      'Built the React / Next.js frontend integration and the Business Incident Analyzer capabilities.',
      'Integrated Google ADK agent workflows and LLM services through CopilotService for AI-assisted incident investigation.',
      'Deployed the core platform to an internal test environment.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'Next.js', 'Datadog APIs', 'Google ADK', 'LLM integration', 'SSE'],
    diagram: {
      title: 'How LogIQ turns Datadog data into findings',
      stages: [
        {
          label: 'Source',
          nodes: [{ id: 'dd', label: 'Datadog', detail: 'Logs and traces are retrieved through the Datadog APIs.' }],
        },
        {
          label: 'FastAPI backend',
          nodes: [
            { id: 'trace', label: 'DatadogTraceService', detail: 'Retrieves trace data for an investigation.' },
            { id: 'fetch', label: 'LogFetcher', detail: 'Retrieves the matching log events.' },
            { id: 'analyze', label: 'LogAnalyzer', detail: 'Analyzes and correlates logs and traces.' },
            { id: 'html', label: 'HTMLFormatter', detail: 'Formats the analysis for display.' },
          ],
        },
        {
          label: 'Execution',
          nodes: [
            {
              id: 'bg',
              label: 'Background jobs + SSE',
              detail: 'Long-running investigations run asynchronously and report real-time progress through Server-Sent Events.',
            },
          ],
        },
        {
          label: 'Intelligence',
          nodes: [
            { id: 'bia', label: 'Business Incident Analyzer', detail: 'Incident analysis capabilities built on top of the log and trace analysis.' },
            { id: 'copilot', label: 'CopilotService', detail: 'Connects Google ADK agent workflows to LLM services for AI-assisted incident investigation.' },
          ],
        },
        {
          label: 'Interface',
          nodes: [{ id: 'ui', label: 'React / Next.js UI', detail: 'Interactive analysis view that shows progress and results as they arrive.' }],
        },
      ],
    },
  },
  {
    id: 'spydersense',
    name: 'SpyderSense',
    image: 'images/projects/spydersense-cover.png',
    imageAlt: 'Keyword and semantic retrieval streams merge into a contextual code intelligence node.',
    org: 'Internal engineering platform',
    tagline: 'AI-powered code intelligence',
    categories: ['AI Engineering', 'Developer Tools'],
    summary:
      'Retrieval-based code intelligence built on CodeSpyder’s extracted source-code and release data, serving context to AI agents.',
    problem:
      'AI agents answer better about a codebase when they can retrieve the right facts for the right release. CodeSpyder already extracts that data; SpyderSense makes it searchable.',
    approach:
      'Release data from CodeSpyder is indexed in OpenSearch. Queries run BM25 and vector k-nearest-neighbor retrieval, merge the rankings with Reciprocal Rank Fusion and filter by release. A FastAPI service exposes the search to Google ADK agents.',
    contributions: [
      'Built an AI-assisted code intelligence solution with Google ADK, using CodeSpyder release data as contextual knowledge for agents.',
      'Implemented hybrid search combining OpenSearch BM25 and vector kNN retrieval, fused with Reciprocal Rank Fusion.',
      'Implemented release-aware filtering to retrieve relevant code intelligence across releases.',
      'Developed search capabilities with FastAPI and search_feature_tool; worked on embedding, ranking, indexing and synonym services.',
    ],
    stack: ['Python', 'Google ADK', 'OpenSearch', 'BM25', 'Vector Search', 'RRF', 'FastAPI', 'Embeddings'],
    diagram: {
      title: 'From CodeSpyder data to agent context',
      stages: [
        {
          label: 'Source',
          nodes: [{ id: 'cs', label: 'CodeSpyder release data', detail: 'Structured source-code and release intelligence extracted automatically from repositories.' }],
        },
        {
          label: 'Indexing',
          nodes: [
            { id: 'embed', label: 'Embedding service', detail: 'Creates vector representations of the code intelligence.' },
            { id: 'index', label: 'Indexing + synonyms', detail: 'Indexes the data in OpenSearch and handles synonym expansion.' },
          ],
        },
        {
          label: 'Retrieval',
          nodes: [
            { id: 'bm25', label: 'BM25', detail: 'Keyword-based retrieval in OpenSearch.' },
            { id: 'knn', label: 'Vector kNN', detail: 'Semantic retrieval using k-nearest-neighbor search.' },
            { id: 'rrf', label: 'RRF + release filter', detail: 'Reciprocal Rank Fusion merges both rankings; release-aware filtering keeps results relevant to the right release.' },
          ],
        },
        {
          label: 'Serving',
          nodes: [
            { id: 'api', label: 'FastAPI + search_feature_tool', detail: 'Exposes the search as an API and as a tool for agents.' },
            { id: 'adk', label: 'Google ADK agent', detail: 'Agents use the retrieved results as contextual knowledge about the code.' },
          ],
        },
      ],
    },
  },
  {
    id: 'codespyder',
    name: 'CodeSpyder',
    image: 'images/projects/codespyder-cover.png',
    imageAlt: 'Source code passes through a scanner and resolves into a connected dependency graph.',
    org: 'Internal engineering platform',
    tagline: 'Automated source code intelligence',
    categories: ['Developer Tools', 'Backend Engineering'],
    summary:
      'Python static-analysis platform that analyzes Java source code, JARs and APIs across application repositories.',
    problem:
      'Understanding what an application exposes, depends on and calls externally normally means reading code. CodeSpyder extracts that automatically for every release.',
    approach:
      'Static analysis of Java source and JARs, later extended to Angular and TypeScript, produces structured JSON release reports. Release comparison, a code store and Mermaid diagrams build on those reports.',
    contributions: [
      'Developed and enhanced automated analysis that extracts application operations, dependencies and external service interactions into structured JSON release reports.',
      'Implemented release comparison and change analysis, plus code-store capabilities for storing and retrieving analyzed source intelligence.',
      'Generated Mermaid-based architecture and dependency visualizations.',
      'Expanded analysis to Angular and TypeScript applications, including frontend intelligence and application topology extraction; supported analysis of Prospect and other Sky applications.',
    ],
    stack: ['Python', 'Static Code Analysis', 'Java', 'JAR Analysis', 'Angular', 'TypeScript', 'JSON', 'Mermaid', 'AWS S3'],
    diagram: {
      title: 'What CodeSpyder produces from a repository',
      stages: [
        {
          label: 'Inputs',
          nodes: [
            { id: 'java', label: 'Java source + JARs', detail: 'Application repositories and their packaged libraries.' },
            { id: 'ng', label: 'Angular / TypeScript', detail: 'Frontend applications analyzed for intelligence and application topology.' },
          ],
        },
        {
          label: 'Analysis',
          nodes: [
            { id: 'ops', label: 'Operations + dependencies', detail: 'Extracts application operations, dependencies and external service interactions.' },
          ],
        },
        {
          label: 'Outputs',
          nodes: [
            { id: 'json', label: 'JSON release reports', detail: 'Structured intelligence per release.' },
            { id: 'cmp', label: 'Release comparison', detail: 'Change analysis between releases.' },
            { id: 'mmd', label: 'Mermaid diagrams', detail: 'Architecture and dependency visualizations.' },
            { id: 'store', label: 'Code store', detail: 'Stores and retrieves analyzed source intelligence.' },
          ],
        },
      ],
    },
  },
  {
    id: 'selfcare-split',
    image: 'images/projects/selfcare-split-cover.png',
    imageAlt: 'A monolithic application separates into modular services connected by API paths.',
    name: 'Selfcare Split',
    org: 'Sky Italy / Comcast',
    period: 'January 2025 – Present',
    tagline: 'Microservices transformation',
    categories: ['Backend Engineering', 'Cloud & DevOps'],
    summary:
      'Decomposition of a large monolithic selfcare application into domain-driven microservices for scalability and cloud-native deployment.',
    problem:
      'A large monolithic selfcare application was hard to scale and maintain. The goal is domain-driven services that can be deployed independently in the cloud.',
    approach:
      'Split the monolith by domain, extract shared logic into reusable private APIs, move authentication and critical flows into standalone services and automate infrastructure with Terraform.',
    contributions: [
      'Contributed to decomposing the monolith into domain-driven microservices and modernized legacy Java codebases.',
      'Developed reusable private APIs for shared components.',
      'Migrated authentication logic and critical business flows into standalone services.',
      'Automated infrastructure provisioning with Terraform and supported deployments across multiple environments.',
      'Strengthened automated testing with JUnit 5, Tavern and WireMock; supported reliable CI/CD deployments.',
    ],
    stack: ['Java 21', 'Spring Boot', 'AWS', 'Docker', 'Terraform', 'JUnit 5', 'WireMock', 'Tavern', 'CI/CD'],
    diagram: {
      title: 'Monolith to domain-driven services',
      stages: [
        {
          label: 'Before',
          nodes: [{ id: 'mono', label: 'Monolithic selfcare app', detail: 'A large application containing every selfcare domain.' }],
        },
        {
          label: 'After',
          nodes: [
            { id: 'auth', label: 'Standalone authentication', detail: 'Authentication logic migrated into its own service.' },
            { id: 'flows', label: 'Domain services', detail: 'Critical business flows moved into domain-driven microservices.' },
            { id: 'api', label: 'Private reusable APIs', detail: 'Shared components exposed once, reducing duplicated implementation.' },
          ],
        },
        {
          label: 'Delivery',
          nodes: [
            { id: 'infra', label: 'AWS + Terraform + Docker', detail: 'Infrastructure provisioned as code and deployed across multiple environments.' },
            { id: 'test', label: 'JUnit 5, Tavern, WireMock', detail: 'Automated tests support reliable CI/CD deployments.' },
          ],
        },
      ],
    },
  },
  {
    id: 'prospect',
    image: 'images/projects/prospect-cover.png',
    imageAlt: 'Self-service and assisted sales routes converge on a secure onboarding platform.',
    name: 'Prospect',
    org: 'Sky UK / Comcast',
    period: 'October 2024 – Present',
    tagline: 'Seller and customer onboarding',
    categories: ['Backend Engineering', 'Cloud & DevOps'],
    summary:
      'Backend development and modernization of the platform behind AOL (customer) and AFD (seller-assisted) onboarding journeys.',
    problem:
      'Sky UK onboards prospects through two journeys, self-service (AOL) and seller-assisted (AFD). Both depend on a legacy backend that needed modernizing and new commercial features.',
    approach:
      'Migrate the backend to Java 21, extend promotion and seller-role capabilities, replace username/password login in AFD with Microsoft Authentication and automate infrastructure and delivery.',
    contributions: [
      'Migrated legacy components from Java 8/11 to Java 21 and contributed to the cart module migration.',
      'Implemented double-discount functionality, enhanced promotional management and introduced seller roles (tele-seller, collaborators, VIP).',
      'Integrated Microsoft Authentication (Elena 2.0) into the AFD journey.',
      'Containerized development and debugging environments with Docker; automated provisioning with Terraform; worked with AWS CodePipeline and Jenkins.',
      'Resolved production issues using AWS logs and alarms; expanded test coverage with JUnit 5, WireMock and Tavern.',
    ],
    stack: ['Java 21', 'Spring Boot', 'AWS', 'Docker', 'Terraform', 'Jenkins', 'CodePipeline', 'JUnit 5', 'WireMock', 'Tavern'],
    diagram: {
      title: 'Prospect at a glance',
      stages: [
        {
          label: 'Journeys',
          nodes: [
            { id: 'aol', label: 'AOL', detail: 'The customer onboarding journey.' },
            { id: 'afd', label: 'AFD', detail: 'The seller-assisted journey. Login moved to Microsoft Authentication (Elena 2.0).' },
          ],
        },
        {
          label: 'Backend capabilities',
          nodes: [
            { id: 'cart', label: 'Cart module', detail: 'Migrated as part of the modernization.' },
            { id: 'promo', label: 'Double discounts', detail: 'Double-discount functionality and enhanced promotional management.' },
            { id: 'roles', label: 'Seller roles', detail: 'New roles: tele-seller, collaborators and VIP.' },
          ],
        },
        {
          label: 'Platform',
          nodes: [
            { id: 'j21', label: 'Java 21', detail: 'Legacy components migrated from Java 8/11.' },
            { id: 'ops', label: 'Docker, Terraform, CI/CD', detail: 'Containerized environments, Terraform provisioning, AWS CodePipeline and Jenkins.' },
          ],
        },
      ],
    },
  },
]

export interface SmallBuild {
  name: string
  text: string
  tech: string[]
  href?: string
}

export const smallBuilds: SmallBuild[] = [
  {
    name: 'Jenkins deployment verification',
    text: 'Automated system that detects deployment failures and reduces manual verification effort.',
    tech: ['Jenkins', 'Automation'],
  },
  {
    name: 'IntelliJ Javadoc Generator',
    text: 'Plugin built to improve documentation efficiency and developer productivity.',
    tech: ['Java', 'IntelliJ'],
  },
  {
    name: 'Discord translation bot',
    text: 'Python bot that crawls novel sites and translates content.',
    tech: ['Python', 'Selenium', 'Requests'],
    href: 'https://github.com/Ajurahul/translation-bot',
  },
  {
    name: 'AI License Plate Detector',
    text: 'Computer vision project that detects and recognizes license plates.',
    tech: ['Python', 'Computer vision'],
    href: 'https://github.com/Ajurahul/AI-license-plate-detector',
  },
  {
    name: 'Digit Detective',
    text: 'A Java game where you guess a random number.',
    tech: ['Java'],
    href: 'https://github.com/Ajurahul/DigitDetective',
  },
]

export const additionalSkyWork = [
  'Amburgo MVP1 / MVP2 / MVP3',
  'REM',
  'Blocco Subscriptions',
  'GTV Migration',
  'Sky Insider Drop 3',
  'Monolith Split',
]
