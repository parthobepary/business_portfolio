/** Career timeline + education — static data. */

export interface TimelineItem {
  role: string
  org: string
  period: string
  type: 'work' | 'education'
  current?: boolean
  points: string[]
  tags?: string[]
}

export const timeline: TimelineItem[] = [
  {
    role: 'Full Stack Developer',
    org: 'Nextive Solution',
    period: 'Sep 2022 — Present',
    type: 'work',
    current: true,
    points: [
      'Build and maintain eCommerce, LMS and CRM platforms end to end — Laravel APIs with Nuxt 3 and Vue frontends.',
      'Design relational schemas, REST APIs, authentication and role-based access for multi-tenant products.',
      'Develop responsive, accessible UI in Tailwind CSS, standardising shared component libraries across projects.',
      'Implement real-time features — live tracking, notifications and event streams — with WebSockets and Socket.IO.',
      'Containerise services with Docker and maintain CI/CD pipelines for predictable, low-downtime releases.',
    ],
    tags: ['Laravel', 'Nuxt 3', 'Vue 3', 'Docker', 'Socket.IO'],
  },
  {
    role: 'Freelance Full Stack Developer',
    org: 'Independent',
    period: '2023 — Present',
    type: 'work',
    current: true,
    points: [
      'Deliver client web applications from requirement scoping through to deployment and handover.',
      'Build on Laravel + Inertia/Vue and Nuxt 3 + Laravel API stacks across education, eCommerce and SaaS domains.',
      'Integrate payment gateways, courier APIs and server-side conversion tracking (Meta Pixel & Conversions API).',
    ],
    tags: ['Laravel', 'Inertia.js', 'NestJS', 'Laravel Vapor'],
  },
  {
    role: 'BSc in Computer Science & Engineering',
    org: 'Dhaka International University',
    period: 'Graduated 2022',
    type: 'education',
    points: ['Bachelor of Science in Computer Science & Engineering.'],
  },
]

export const languages = [
  { name: 'English', level: 'Fluent' },
  { name: 'Bengali', level: 'Native' },
]

/** Options for the contact form — pure client-side data. */
export const projectTypes = [
  'Full stack web application',
  'SaaS platform',
  'eCommerce store',
  'LMS / education platform',
  'CRM / admin dashboard',
  'API / backend only',
  'Frontend only (Vue / Nuxt)',
  'Something else',
]

export const budgetRanges = [
  'Under $500',
  '$500 — $1,500',
  '$1,500 — $5,000',
  '$5,000+',
  'Hourly / ongoing',
  'Not sure yet',
]
