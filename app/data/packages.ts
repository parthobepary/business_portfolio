/**
 * Published open-source npm packages.
 * Static data — update the version here when you publish a new release.
 */

export interface NpmPackage {
  name: string
  version: string
  description: string
  tags: string[]
  npmUrl: string
  githubUrl: string
  /** `npm i <install>` — shown with a copy button */
  install: string
}

export const packages: NpmPackage[] = [
  {
    name: '@parthobepary/nuxt-meta-pixel',
    version: '1.0.7',
    description:
      'Lightweight Meta (Facebook) Pixel module for Nuxt 3 and 4 — GDPR consent handling, advanced matching, cookie validation and server-side Conversions API support.',
    tags: ['Nuxt 3 / 4', 'Meta Pixel', 'Conversions API', 'GDPR consent', 'Advanced matching'],
    npmUrl: 'https://www.npmjs.com/package/@parthobepary/nuxt-meta-pixel',
    githubUrl: 'https://github.com/parthobepary/facebook-pixel',
    install: '@parthobepary/nuxt-meta-pixel',
  },
  {
    name: '@parthobepary/nuxt-ga',
    version: '1.0.1',
    description:
      'Google Analytics module for Nuxt 3 and 4 — GA4, Google Tag Manager and Universal Analytics, with e-commerce tracking, lazy loading and GDPR consent mode.',
    tags: ['Nuxt 3 / 4', 'GA4', 'Google Tag Manager', 'eCommerce tracking', 'Consent mode'],
    npmUrl: 'https://www.npmjs.com/package/@parthobepary/nuxt-ga',
    githubUrl: 'https://github.com/parthobepary/google-ga',
    install: '@parthobepary/nuxt-ga',
  },
]
