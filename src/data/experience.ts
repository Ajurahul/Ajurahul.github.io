import type { ExperienceEntry } from './types'

export const experience: ExperienceEntry[] = [
  {
    company: 'Comcast / Sky',
    role: 'Development Engineer 2',
    period: 'October 2024 – Present',
    location: 'Comcast India Engineering Center, Chennai',
    summary:
      'Backend engineering within the Sky telecom ecosystem: Java 21 / Spring Boot services, cloud infrastructure automation and AI-assisted engineering tools across Sky UK and Sky Italy initiatives.',
    highlights: [
      'Migrated legacy Java 8/11 components to Java 21 and built Spring Boot services for Sky UK and Sky Italy',
      'Contributed to decomposing a monolithic selfcare application into domain-driven microservices for Sky Italy',
      'Automated infrastructure with Terraform, delivered through AWS CodePipeline and Jenkins CI/CD, and tested with JUnit 5, WireMock and Tavern',
      'Resolved production issues using AWS logs and alarms, and built internal AI engineering tools in Python',
    ],
    details: [
      {
        title: 'Prospect – Seller & Customer Onboarding (Sky UK)',
        period: 'October 2024 – Present',
        text: 'Backend development and modernization of the platform behind AOL (customer) and AFD (seller-assisted) onboarding journeys.',
        bullets: [
          'Migrated legacy components from Java 8/11 to Java 21 and contributed to the cart module migration.',
          'Implemented double-discount functionality and introduced new seller roles (tele-seller, collaborators, VIP).',
          'Integrated Microsoft Authentication (Elena 2.0) into the AFD journey, replacing username/password login.',
          'Containerized development and debugging environments with Docker.',
          'Resolved production issues using AWS logs and alarms.',
        ],
        tech: ['Java 21', 'Spring Boot', 'AWS', 'Docker', 'Terraform', 'Jenkins', 'CodePipeline'],
        projectId: 'prospect',
      },
      {
        title: 'Selfcare Split – Microservices Transformation (Sky Italy)',
        period: 'January 2025 – Present',
        text: 'Decomposition of a large monolithic selfcare application into domain-driven microservices.',
        bullets: [
          'Contributed to decomposing the monolith and modernized legacy Java codebases.',
          'Designed and implemented private APIs for reusable components, reducing duplicated implementation.',
          'Migrated authentication logic and critical business flows into standalone services.',
          'Automated infrastructure provisioning with Terraform across multiple environments.',
        ],
        tech: ['Java 21', 'Spring Boot', 'AWS', 'Docker', 'Terraform', 'JUnit 5', 'WireMock', 'Tavern'],
        projectId: 'selfcare-split',
      },
      {
        title: 'Internal AI engineering platforms',
        period: 'LogIQ, SpyderSense, CodeSpyder',
        text: 'Python tools for incident analysis, code intelligence and automated source analysis, built to improve engineering productivity.',
        projectId: 'logiq',
      },
      {
        title: 'Additional Sky delivery exposure',
        period: '',
        text: 'Amburgo MVP1/MVP2/MVP3, REM, Blocco Subscriptions, GTV Migration, Sky Insider Drop 3, Monolith Split.',
      },
    ],
  },
  {
    company: 'Infosys',
    role: 'Senior System Engineer',
    period: 'January 2021 – September 2024',
    summary:
      'Java and Spring Boot backend development, application security remediation and legacy modernization, with automation to reduce manual engineering effort.',
    highlights: [
      'Developed and maintained backend components with Liquibase-managed database migrations',
      'Remediated FOSS and penetration-test vulnerabilities using Nexus, Fortify and TRM findings',
      'Migrated Java 7 applications to Java 8 with JUnit and Mockito test coverage',
      'Automated FOSS upgrades and built a Jenkins deployment verification system',
    ],
    details: [
      {
        title: 'Life Cycle Management (LCM)',
        period: 'June 2023 – September 2024',
        text: 'Developed and maintained backend components, with database changes and migrations managed through Liquibase. Automated FOSS upgrades across DTCC applications and enabled centralized vulnerability status tracking.',
      },
      {
        title: 'Master Reference Data and Program Management',
        period: 'January 2023 – April 2023',
        text: 'Maintained and enhanced Master Reference Data functionality with user-facing pages built on JSP, Spring MVC and DB2. Upgraded the AWS Lambda runtime to Java 8 on Amazon Linux 2.',
      },
      {
        title: 'Application Security and Remediation',
        period: 'January 2022 – December 2022',
        text: 'Resolved FOSS vulnerabilities found through TRM testing and Nexus scanning, addressed penetration-testing findings and fixed Fortify issues in Jenkins packaging pipelines.',
      },
      {
        title: 'PCWEB – Modernization',
        period: 'July 2021 – December 2021',
        text: 'Migrated legacy application code from Java 7 to Java 8, wrote JUnit and Mockito tests, and integrated HIPAM functionality for text password clearance.',
      },
      {
        title: 'Financial calculation application',
        period: '',
        text: 'Also contributed to a public-facing financial calculation application built with Spring Boot and JavaScript.',
      },
    ],
  },
]
