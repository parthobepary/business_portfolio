import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // Keep the build dir in the project root (Nuxt 4 defaults it into
  // node_modules/.cache, which breaks asset path resolution in dev on Windows).
  buildDir: '.nuxt',

  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  // Fully static site. `npm run generate` prerenders every route to plain
  // HTML/CSS/JS in .output/public — no server, no API, no database.
  ssr: true,

  runtimeConfig: {
    public: {
      // Override at build time:
      //   NUXT_PUBLIC_SITE_URL=https://your-domain.com npm run generate
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://parthobepary.github.io/business_portfolio',
    },
  },

  modules: ['@vueuse/motion/nuxt'],

  css: ['~/styles/main.css'],

  vite: {
    plugins: [tailwindcss()],
    ssr: {
      // Keep unctx consistently external in the SSR bundle, otherwise the
      // async-context transform injects it both ways and the build fails.
      external: ['unctx'],
    },
  },

  nitro: {
    externals: { inline: ['unctx'] },
    prerender: {
      crawlLinks: true,
      routes: ['/'],
      failOnError: false,
    },
  },

  app: {
    // GitHub Pages serves from /<repo>/ — set NUXT_APP_BASE_URL=/business_portfolio/
    // before `npm run generate`. Cloudflare / Netlify / Vercel need nothing.
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    buildAssetsDir: 'assets',
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Partho Bepary — Full Stack Web Developer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Full stack web developer with 4+ years building production SaaS, eCommerce, LMS and CRM platforms with Laravel, Nuxt, Vue and NestJS.',
        },
        { name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#070810', media: '(prefers-color-scheme: dark)' },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Partho Bepary — Full Stack Web Developer' },
        {
          property: 'og:description',
          content:
            'Laravel · Nuxt / Vue · NestJS. Building fast, scalable and maintainable web products.',
        },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap',
        },
      ],
    },
  },

  features: {
    // Keep the shipped CSS lean.
    inlineStyles: false,
  },
})
