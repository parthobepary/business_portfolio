/** Skills & services content — static data, edit freely. */

export interface SkillGroup {
  title: string
  icon: 'Code2' | 'Server' | 'Layout' | 'Database' | 'Network' | 'Container'
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    icon: 'Code2',
    items: ['PHP', 'JavaScript (ES6+)', 'TypeScript', 'SQL'],
  },
  {
    title: 'Backend',
    icon: 'Server',
    items: ['Laravel', 'Inertia.js', 'NestJS', 'Node.js', 'Express', 'REST API design', 'Queues & jobs'],
  },
  {
    title: 'Frontend',
    icon: 'Layout',
    items: ['Vue 3', 'Nuxt 3 / 4', 'Pinia', 'Tailwind CSS', 'SCSS', 'Responsive & accessible UI'],
  },
  {
    title: 'Database',
    icon: 'Database',
    items: ['MySQL', 'MongoDB', 'Eloquent ORM', 'Schema design', 'Query optimisation'],
  },
  {
    title: 'Architecture',
    icon: 'Network',
    items: ['Microservices', 'WebSockets / Socket.IO', 'Payment & third-party APIs', 'Server-side tracking'],
  },
  {
    title: 'DevOps & Tools',
    icon: 'Container',
    items: ['Docker', 'Kubernetes', 'CI/CD', 'Git & GitHub', 'Laravel Vapor', 'Serverless deploy'],
  },
]

/** Scrolling tech marquee under the hero. */
export const techMarquee: string[] = [
  'Laravel',
  'Nuxt',
  'Vue 3',
  'NestJS',
  'TypeScript',
  'Node.js',
  'Inertia.js',
  'Tailwind CSS',
  'MySQL',
  'MongoDB',
  'Docker',
  'Kubernetes',
  'Socket.IO',
  'Pinia',
  'REST APIs',
  'CI/CD',
]

export interface Service {
  title: string
  description: string
  icon:
    | 'Boxes'
    | 'Layers'
    | 'Server'
    | 'RadioTower'
    | 'CreditCard'
    | 'ChartNoAxesCombined'
    | 'Gauge'
    | 'Bug'
    | 'Rocket'
  points: string[]
}

export const services: Service[] = [
  {
    title: 'Full Stack Web Applications',
    description:
      'Complete products built end to end — data model, API, interface and deployment — so one person owns the whole path from idea to production.',
    icon: 'Boxes',
    points: ['Laravel + Vue / Nuxt', 'Inertia or decoupled API', 'Clean, documented code'],
  },
  {
    title: 'SaaS Product Development',
    description:
      'Multi-tenant platforms with subscriptions, role-based access, admin dashboards and the automation that keeps operations running without manual work.',
    icon: 'Layers',
    points: ['Multi-tenancy', 'Billing & subscriptions', 'Admin & analytics dashboards'],
  },
  {
    title: 'API & Backend Architecture',
    description:
      'REST APIs designed to stay maintainable as the product grows — predictable resources, validation, queues and background jobs where they belong.',
    icon: 'Server',
    points: ['REST API design', 'Queues & scheduled jobs', 'Microservice splits'],
  },
  {
    title: 'Payment Gateway Integration',
    description:
      'Checkout and billing wired into the gateways your customers actually use, with webhooks, refunds and failure states handled properly — not just the happy path.',
    icon: 'CreditCard',
    points: ['Local & international gateways', 'Webhooks & reconciliation', 'Subscriptions & refunds'],
  },
  {
    title: 'Tracking & Analytics Setup',
    description:
      'Meta Pixel, Google Tag Manager and GA4 installed correctly — including server-side Conversions API and consent handling. I maintain open-source Nuxt modules for exactly this.',
    icon: 'ChartNoAxesCombined',
    points: ['Meta Pixel + Conversions API', 'GTM & GA4 / dataLayer', 'GDPR consent mode'],
  },
  {
    title: 'Performance & Site Optimization',
    description:
      'Making an existing site measurably faster — Core Web Vitals, payload size, caching, database queries and render-blocking work, with before/after numbers.',
    icon: 'Gauge',
    points: ['Core Web Vitals & Lighthouse', 'Bundle, image & cache tuning', 'Query optimisation'],
  },
  {
    title: 'Bug Fixing & Maintenance',
    description:
      'Taking over an existing codebase to fix what is broken, clear the backlog and keep it healthy — dependency upgrades, regressions and the issues nobody wants to touch.',
    icon: 'Bug',
    points: ['Debugging & hotfixes', 'Legacy code rescue', 'Ongoing maintenance retainers'],
  },
  {
    title: 'Real-time Systems',
    description:
      'Live dashboards, notifications and task tracking powered by WebSockets, so users see changes the moment they happen instead of refreshing.',
    icon: 'RadioTower',
    points: ['Socket.IO integration', 'Live notifications', 'Event-driven updates'],
  },
  {
    title: 'Deployment & DevOps',
    description:
      'Containerised services and CI/CD pipelines that make releases boring — predictable, repeatable and low-downtime.',
    icon: 'Rocket',
    points: ['Docker & Kubernetes', 'CI/CD pipelines', 'Serverless / Vapor deploys'],
  },
]
