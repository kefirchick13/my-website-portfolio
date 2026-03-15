export type Project = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  websiteUrl?: string;
  stack: string[];
  tasks: string[];
  images: string[];
};

export const projects: Project[] = [
  {
    id: "1",
    slug: "saby-sbis-hrm",
    title: "Saby (SBIS) — HRM",
    shortDescription: "Tensor. HRM app for personnel control, scheduling, and leave management. Time tracking, 1C integration, shift registry, smart notifications.",
    description:
      "Saby (SBIS) — HRM (Human Resource Management). Application for personnel control, shift scheduling, and leave management within a leading Russian business ecosystem.",
    websiteUrl: "https://saby.ru/",
    stack: [
      "TypeScript",
      "React",
      "Redux Toolkit",
      "TanStack Query",
      "Storybook",
      "Webpack",
      "React Hook Form",
      "Vitest",
      "React Testing Library",
    ],
    tasks: [
      "Implemented a time tracking system with biometrics and geolocation, improving accuracy of shift and attendance data.",
      "Designed a time tracking system with configurable clock-in/out rules and automatic notifications to managers about violations.",
      "Developed the Shift Schedule registry for managing shift plans. Optimized performance for bulk creation, copying, and assignment of shifts.",
      "For the HR EDM product, built a document viewer with unified templates, standardizing HR documentation workflows for clients.",
      "Automated onboarding: developed a step-by-step procedure engine that generates document packages and sends them for signature, ensuring compliance.",
      "Built a time tracking registry that compares planned shifts with actuals, giving managers a tool for objective control and discipline.",
      "Created an integration module with external systems and 1C for the Payroll & HR product. Automated export of worked hours, sick leave, and vacation data, cutting accountants’ manual work by 70% and eliminating calculation errors.",
      "Implemented flexible filters and Excel/PDF export in the Shift Schedule. Enabled clients to build audit reports on their own, reducing load on implementers.",
      "Introduced a Smart Notifications mechanism in the time control system. The service notifies managers of tardiness and breaks so they can react quickly to deviations.",
    ],
    images: [
      "/assets/images/saby-preview-image.png",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
    ],
  },
  {
    id: "2",
    slug: "corporate-digital-solutions",
    title: "Systematic Consulting",
    shortDescription: "Digital solutions for government and corporate sectors. Architecture & CI/CD, SSO, GitLab microservice, PWA, DB migration, Module Federation, Storybook.",
    description:
      "Systematic Consulting is a leading provider of IT solutions and services with 25 years on the Russian market. Part of the NKK group, which since 2004 has developed its own IT products for Russian companies and serves government, finance, energy, telecom, industry, and retail. The project involved building digital solutions for government and corporate clients: architecture and CI/CD, SSO, internal tools, PWA, and legacy migration.",
    websiteUrl: "https://systematica-consulting.ru/",
    stack: [
      "TypeScript",
      "React",
      "Redux Toolkit",
      "Node.js",
      "PostgreSQL",
      "Vite",
      "GitLab CI/CD",
      "Docker",
      "Micro-frontends (Module Federation)",
      "Storybook",
      "Vitest",
      "React Testing Library",
    ],
    tasks: [
      "Designed project architecture and set up CI/CD: automated releases with tests, build, and deploy to staging. This enabled scaling (team grew to 10+ people) and improved release reliability.",
      "Integrated the proprietary auth system with corporate SSO. Implemented single sign-on across all internal services, improving security and convenience for employees.",
      "Built a GitLab integration microservice: on GitLab Actions events it auto-assigned reviewers, collected activity metrics, and sent Telegram notifications. Speeded up review assignment and gave the tech lead clear analytics.",
      "Developed a PWA module for offline use with IndexedDB — key ERP functions became available offline. Introduced caching (RTK Query), reducing response time and backend load.",
      "Created a tool to migrate schemas and data from MS SQL Server to PostgreSQL. Fully automated the transition of a legacy government project with zero data loss and no downtime.",
      "Introduced micro-frontends (Module Federation). Three teams could develop independently, which accelerated the release cycle.",
      "Built a UI component library with Storybook documentation. The solution became the corporate standard, unified design across internal applications, and sped up development.",
    ],
    images: [
      "/assets/images/systematic-consulting-merged.png",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80",
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
    ],
  },
];
