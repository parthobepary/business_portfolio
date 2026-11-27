<script setup lang="ts">
// Single-page portfolio — every section is an anchor target for the nav.
import { site, defaultSiteUrl } from '~/data/site'
import { projects } from '~/data/projects'
import { packages } from '~/data/packages'
import { skillGroups } from '~/data/skills'

const rawUrl = String(useRuntimeConfig().public.siteUrl || defaultSiteUrl)
const siteUrl = rawUrl.endsWith('/') ? rawUrl.slice(0, -1) : rawUrl

const canonical = `${siteUrl}/`
const ogImageUrl = `${siteUrl}${site.ogImage}`

useSeoMeta({
  title: site.seoTitle,
  description: site.seoDescription,
  keywords: site.keywords.join(', '),
  author: site.name,

  ogType: 'website',
  ogSiteName: `${site.name} — Portfolio`,
  ogTitle: site.seoTitle,
  ogDescription: site.seoDescription,
  ogUrl: canonical,
  ogImage: ogImageUrl,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${site.name} — ${site.role}`,
  ogLocale: 'en_US',

  twitterCard: 'summary_large_image',
  twitterTitle: site.seoTitle,
  twitterDescription: site.seoDescription,
  twitterImage: ogImageUrl,
  twitterImageAlt: `${site.name} — ${site.role}`,

  robots: 'index, follow, max-image-preview:large, max-snippet:-1',
})

/**
 * Structured data — tells search engines who this is, what the work is and
 * which profiles belong to the same person.
 */
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  description: site.seoDescription,
  url: canonical,
  image: ogImageUrl,
  email: `mailto:${site.email}`,
  telephone: site.phoneIntl,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dhaka',
    addressCountry: 'BD',
  },
  sameAs: site.socials.map((s) => s.url),
  knowsAbout: skillGroups.flatMap((g) => g.items),
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Dhaka International University',
  },
  worksFor: { '@type': 'Organization', name: 'Nextive Solution' },
  knowsLanguage: ['English', 'Bengali'],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: `${site.name} — Portfolio`,
  url: canonical,
  description: site.seoDescription,
  inLanguage: 'en',
  author: { '@type': 'Person', name: site.name },
}

const portfolioSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Selected projects and open-source packages',
  itemListElement: [
    ...projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'CreativeWork',
        name: p.title,
        description: p.description,
        keywords: p.technologies.join(', '),
        ...(p.liveUrl ? { url: p.liveUrl } : {}),
      },
    })),
    ...packages.map((pkg, i) => ({
      '@type': 'ListItem',
      position: projects.length + i + 1,
      item: {
        '@type': 'SoftwareSourceCode',
        name: pkg.name,
        description: pkg.description,
        codeRepository: pkg.githubUrl,
        url: pkg.npmUrl,
        programmingLanguage: 'TypeScript',
      },
    })),
  ],
}

useHead({
  link: [{ rel: 'canonical', href: canonical }],
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(personSchema) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(websiteSchema) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(portfolioSchema) },
  ],
})
</script>

<template>
  <HeroSection />
  <AboutSection />
  <ServicesSection />
  <SkillsSection />
  <ProjectsSection />
  <PackagesSection />
  <ExperienceSection />
  <GallerySection />
  <ContactSection />
</template>
