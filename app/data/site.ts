/**
 * Global site / contact details.
 * Everything on the site reads from here — edit this file, nothing else.
 */

export interface SocialLink {
  name: string
  url: string
  /** lucide-vue-next icon name used in components */
  icon: 'Github' | 'Linkedin' | 'Facebook' | 'Mail' | 'Phone' | 'MessageCircle'
}

/**
 * Public URL the site is deployed at — used for canonical links, Open Graph
 * tags and the sitemap. Override at build time:
 *   NUXT_PUBLIC_SITE_URL=https://your-domain.com npm run generate
 */
/** Fallback only — the real value comes from runtimeConfig.public.siteUrl. */
export const defaultSiteUrl = 'https://parthobepary.github.io/business_portfolio'

export const site = {
  name: 'Partho Bepary',
  initials: 'PB',
  role: 'Full Stack Web Developer',
  stack: 'Laravel · Nuxt / Vue · NestJS',
  location: 'Dhaka, Bangladesh',
  available: true,
  availableText: 'Available for new projects',

  headline: 'I build fast, scalable web products end to end.',
  intro:
    'Full stack web developer with 4+ years delivering production SaaS, eCommerce, LMS and CRM platforms on Laravel, Nuxt and NestJS — from database schema and API architecture through to the interface people actually use.',

  email: 'beparypartho@gmail.com',
  /** Shown to humans */
  phone: '01798339054',
  /** Used by tel: links */
  phoneIntl: '+8801798339054',
  /** Digits only, used by wa.me */
  whatsapp: '8801798339054',

  /** Static file in /public */
  resume: '/Partho_Bepary_CV.pdf',

  /* ---------------------------- SEO ---------------------------- */
  seoTitle: 'Partho Bepary — Full Stack Web Developer (Laravel, Nuxt, NestJS)',
  seoDescription:
    'Full stack web developer with 4+ years building production SaaS, eCommerce, LMS and CRM platforms with Laravel, Nuxt, Vue and NestJS. Available for freelance and contract work.',
  ogImage: '/og-image.png',
  keywords: [
    'Partho Bepary',
    'full stack web developer',
    'Laravel developer',
    'Nuxt developer',
    'Vue.js developer',
    'NestJS developer',
    'SaaS developer',
    'freelance web developer Bangladesh',
    'Dhaka web developer',
    'Meta Pixel Conversions API',
    'payment gateway integration',
  ],

  socials: [
    { name: 'GitHub', url: 'https://github.com/parthobepary?tab=repositories', icon: 'Github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/partho-bepary/', icon: 'Linkedin' },
    { name: 'Facebook', url: 'https://www.facebook.com/pallabbiswas.5sep', icon: 'Facebook' },
  ] satisfies SocialLink[],

  stats: [
    { value: '4+', label: 'Years experience' },
    { value: '6', label: 'Projects showcased' },
    { value: '20+', label: 'Technologies used' },
    { value: '100%', label: 'Remote friendly' },
  ],
} as const

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Open source', href: '#open-source' },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const
