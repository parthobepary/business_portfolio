/**
 * Project showcase data — static, local, no API.
 * Add a new object to `projects` and it appears on the site.
 *
 * thumbnail: drop an image in /public/images/projects/ and reference it as
 *            '/images/projects/my-shot.png'. Leave it as '' to use the
 *            generated gradient cover instead.
 */

export type ProjectCategory = 'SaaS' | 'Education' | 'eCommerce' | 'CRM'

export interface Project {
  id: string
  title: string
  description: string
  thumbnail: string
  technologies: string[]
  category: ProjectCategory
  liveUrl: string
  githubUrl: string
  /** Shown as a small highlight list on the card back / detail */
  highlights?: string[]
  year?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'bd-funnel-builder',
    title: 'BD Funnel Builder SaaS',
    description:
      'Drag-and-drop website builder for eCommerce businesses, with a full CMS, CRM and automated order and courier workflows running on a microservice architecture.',
    thumbnail: '/images/projects/bd-funnel-builder.webp',
    technologies: ['Laravel', 'Node.js', 'Nuxt 3', 'Docker', 'MySQL'],
    category: 'SaaS',
    liveUrl: '',
    githubUrl: '',
    highlights: [
      'Drag-and-drop page builder',
      'CMS, CRM and admin dashboards',
      'Automated order & courier handling',
    ],
    year: '2023 — Present',
    featured: true,
  },
  {
    id: 'coaching-manager',
    title: 'Coaching Manager',
    description:
      'Management system for coaching centres covering batches, student enrolment, attendance, fee collection and reporting, with role-based admin tooling.',
    thumbnail: '/images/projects/coaching-manager.webp',
    technologies: ['Laravel', 'Inertia.js', 'Vue 3', 'MySQL', 'Tailwind CSS'],
    category: 'Education',
    liveUrl: '',
    githubUrl: '',
    highlights: ['Batch & enrolment management', 'Attendance and fee tracking', 'Role-based access'],
    year: '2024',
    featured: true,
  },
  {
    id: 'mcq-boss',
    title: 'MCQ Boss',
    description:
      'Online MCQ and exam-preparation platform with question banks, timed mock tests and performance analytics, served by a fully typed NestJS API.',
    thumbnail: '/images/projects/mcq-boss.webp',
    technologies: ['Nuxt 3', 'NestJS', 'TypeScript', 'MongoDB'],
    category: 'Education',
    liveUrl: '',
    githubUrl: '',
    highlights: ['Question bank management', 'Timed mock exams', 'Performance analytics'],
    year: '2025',
    featured: true,
  },
  {
    id: 'admission-assistant',
    title: 'Admission Assistant',
    description:
      'Student admission guide platform helping applicants explore institutions and courses, check eligibility and follow the admission process step by step.',
    thumbnail: '/images/projects/admission-assistant.webp',
    technologies: ['Nuxt 3', 'Laravel', 'MySQL', 'Tailwind CSS'],
    category: 'Education',
    liveUrl: '',
    githubUrl: '',
    highlights: ['Institution & course discovery', 'Eligibility checking', 'Guided admission steps'],
    year: '2025',
    featured: true,
  },
  {
    id: 'online-lms',
    title: 'Online LMS Platform',
    description:
      'Learning management system for course delivery, exam modules, subscriptions and payments, with instructor and administrator tooling.',
    thumbnail: '/images/projects/online-lms.webp',
    technologies: ['Laravel', 'Nuxt.js', 'MySQL'],
    category: 'Education',
    liveUrl: '',
    githubUrl: '',
    highlights: ['Course delivery & exams', 'Subscriptions and payments', 'Instructor dashboard'],
    year: '2023',
  },
  {
    id: 'ota-crm',
    title: 'OTA CRM System',
    description:
      'Customer relationship management system for the travel / OTA industry with real-time task tracking, event generation and review modules over WebSockets.',
    thumbnail: '/images/projects/ota-crm.webp',
    technologies: ['NestJS', 'Nuxt.js', 'Socket.IO', 'TypeScript'],
    category: 'CRM',
    liveUrl: '',
    githubUrl: '',
    highlights: ['Real-time task tracking', 'Event generation', 'Review & feedback modules'],
    year: '2024',
  },
]
