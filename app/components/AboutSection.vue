<script setup lang="ts">
import {
  GraduationCap,
  Globe,
  Briefcase,
  CheckCircle2,
  Compass,
  Package,
  Zap,
  Handshake,
} from 'lucide-vue-next'
import { site } from '~/data/site'
import { languages } from '~/data/experience'
import { packages } from '~/data/packages'

const facts = [
  { icon: Briefcase, label: 'Experience', value: '4+ years, full stack' },
  { icon: GraduationCap, label: 'Education', value: 'BSc in CSE, DIU (2022)' },
  { icon: Globe, label: 'Languages', value: languages.map((l) => `${l.name} (${l.level})`).join(' · ') },
]

// Fills the right column so both sides of the grid finish level.
const currently = [
  {
    icon: Zap,
    title: 'Building',
    text: 'SaaS, eCommerce and LMS platforms on Laravel, Nuxt and NestJS.',
  },
  {
    icon: Package,
    title: 'Maintaining',
    text: `${packages.length} open-source Nuxt modules published on npm.`,
  },
  {
    icon: Handshake,
    title: 'Open to',
    text: 'Freelance projects, contract work and long-term collaboration.',
  },
]

const principles = [
  'Own the feature end to end — schema, API, interface, deploy.',
  'Readable code beats clever code; the next developer matters.',
  'Ship small, ship often, keep releases boring and reversible.',
  'Performance and accessibility are requirements, not extras.',
]
</script>

<template>
  <section id="about" class="section-y relative">
    <div class="container-x">
      <SectionHeading
        eyebrow="About"
        title="A developer who stays accountable from database to pixel."
        :description="`Based in ${site.location}, I work across the Laravel and JavaScript ecosystems — building SaaS, eCommerce, LMS and CRM platforms that real businesses run on.`"
      />

      <div class="mt-6 grid sm:mt-7 gap-4 sm:gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 500 } }"
          class="surface-card glow-border p-5 sm:p-7"
        >
          <p class="text-base leading-relaxed text-fg-muted">
            I started on the frontend, building responsive interfaces with Nuxt and Tailwind, and moved
            steadily deeper into the stack — API design, relational modelling, queues, real-time systems
            and the deployment pipelines that carry it all to production.
          </p>
          <p class="mt-4 text-base leading-relaxed text-fg-muted">
            Today I lead features end to end: planning the data model, designing the REST API, building the
            Vue or Nuxt interface on top of it, containerising the result and shipping it through CI/CD.
            I care most about systems that stay maintainable after launch — clear boundaries, predictable
            releases, and code the next developer can read without a guided tour.
          </p>

          <ul class="mt-6 grid gap-3 sm:grid-cols-2">
            <li
              v-for="point in principles"
              :key="point"
              class="flex items-start gap-2.5 text-sm text-fg-muted"
            >
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>

        <div class="flex flex-col gap-4 sm:gap-5">
          <div
            v-for="(fact, i) in facts"
            :key="fact.label"
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 450, delay: i * 110 } }"
            class="surface-card glow-border flex items-center gap-4 p-4 sm:p-5"
          >
            <span
              class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500/15 to-accent-400/15 text-brand-400"
            >
              <component :is="fact.icon" class="h-5 w-5" />
            </span>
            <div class="min-w-0">
              <div class="text-xs font-semibold uppercase tracking-wider text-fg-muted">
                {{ fact.label }}
              </div>
              <div class="mt-0.5 truncate text-sm font-medium">{{ fact.value }}</div>
            </div>
          </div>

          <div
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :visible-once="{ opacity: 1, y: 0, transition: { duration: 450, delay: 330 } }"
            class="surface-card glow-border flex flex-1 flex-col justify-center gap-4 p-5"
          >
            <div class="flex items-center gap-2.5">
              <Compass class="h-4 w-4 text-accent-400" />
              <h3 class="font-display text-xs font-bold uppercase tracking-wider">Right now</h3>
            </div>

            <ul class="space-y-3.5">
              <li v-for="item in currently" :key="item.title" class="flex items-start gap-3">
                <span
                  class="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-surface-2 text-brand-400"
                >
                  <component :is="item.icon" class="h-3.5 w-3.5" />
                </span>
                <div class="min-w-0">
                  <div class="text-sm font-semibold">{{ item.title }}</div>
                  <p class="mt-0.5 text-xs leading-relaxed text-fg-muted">{{ item.text }}</p>
                </div>
              </li>
            </ul>

            <a
              href="#contact"
              class="focus-ring inline-flex items-center justify-center gap-1.5 rounded-xl border border-line-strong px-4 py-2.5 text-sm font-semibold transition-colors hover:border-brand-500"
            >
              Start a conversation
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
