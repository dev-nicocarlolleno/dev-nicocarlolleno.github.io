export const profile = {
  name: 'Nico Carlo Lleno',
  title: 'Senior Full-Stack Software Engineer (Backend Focused)',
  location: 'Philippines (remote friendly)',
  summary: [
    'I build backend systems that keep working when things go wrong: services that run outside the platform they monitor, workflows where a person approves every step that moves money, and APIs with tests that block a bad merge.',
    'I have 8 years of C#/.NET experience (ASP.NET Core, Entity Framework Core, PostgreSQL, SQL Server) and also ship TypeScript/Node.js services and React frontends. I have led a team of 12 developers, set the architecture standard they followed, and reviewed their code before it reached the client.',
  ],
  links: {
    github: 'https://github.com/dev-nicocarlolleno',
    linkedin: 'https://www.linkedin.com/in/nico-carlo-lleno-471168170',
  },
}

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Backend',
    items: ['C#', '.NET 10', 'ASP.NET Core', 'Entity Framework Core', 'TypeScript', 'Node.js', 'REST APIs', 'MQTT'],
  },
  {
    group: 'Data',
    items: ['PostgreSQL', 'SQL Server', 'Azure SQL', 'Migrations', 'SqlKata'],
  },
  {
    group: 'Architecture',
    items: ['Clean Architecture', 'CQRS', 'Domain-Driven Design', 'Multi-tenant design', 'Audit logging'],
  },
  {
    group: 'Frontend',
    items: ['React', 'TypeScript', 'WPF / MVVM', 'HTML / CSS'],
  },
  {
    group: 'Quality and delivery',
    items: ['xUnit', 'Moq', 'FluentAssertions', 'Vitest', 'Playwright', 'Docker', 'GitLab CI', 'GitHub Actions', 'Azure DevOps'],
  },
  {
    group: 'Operations and AI',
    items: ['Prometheus', 'Grafana / Loki', 'OpenID Connect / JWT', 'LLM integration (Claude, OpenAI, Gemini) with human approval'],
  },
]

export type Project = {
  name: string
  status: 'Live' | 'In progress' | 'Planned'
  description: string
  highlights: string[]
  stack: string[]
  repo?: string
  demo?: string
}

export const projects: Project[] = [
  {
    name: 'Gym class and membership booking',
    status: 'In progress',
    description:
      'Booking system for several small gyms. Members book classes or join a waitlist; staff run the roster and check-in.',
    highlights: [
      'No double-booking a full class, even under concurrent requests',
      'Booking state machine: booked, waitlisted, checked in, no-show, cancelled',
      'Waitlist promotion and reminders as background jobs through an outbox',
      'Multi-tenant, OIDC login with member and staff roles',
      'Tests against real SQL Server (Testcontainers), CI, Prometheus and Grafana',
    ],
    stack: ['.NET 10', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Keycloak', 'React', 'TypeScript', 'Docker'],
  },
  {
    name: 'AI job application tracker',
    status: 'Planned',
    description:
      'Tracks my own job applications. Paste a job post and get the role, the stack and a match score against my CV.',
    highlights: [
      'AI drafts are never saved until I approve them',
      'Light model by default, stronger model only when asked',
      'Token and cost metrics, and an audit log of every suggestion and approval',
      'Works with AI switched off (manual entry)',
    ],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Claude API', 'React'],
  },
  {
    name: 'This portfolio site',
    status: 'Live',
    description: 'The page you are reading: a small React app with typed content and automatic deploys.',
    highlights: [
      'React + TypeScript, built with Vite',
      'Lint, type check and build on every push, then published to GitHub Pages',
      'Responsive, light and dark mode, keyboard friendly',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'GitHub Actions'],
    repo: 'https://github.com/dev-nicocarlolleno/dev-nicocarlolleno.github.io',
    demo: 'https://dev-nicocarlolleno.github.io',
  },
]
