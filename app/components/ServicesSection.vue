<script setup lang="ts">
import {
  Boxes,
  Layers,
  Server,
  RadioTower,
  CreditCard,
  ChartNoAxesCombined,
  Gauge,
  Bug,
  Rocket,
  Check,
} from 'lucide-vue-next'
import { services } from '~/data/skills'

const icons = { Boxes, Layers, Server, RadioTower, CreditCard, ChartNoAxesCombined, Gauge, Bug, Rocket }
</script>

<template>
  <section id="services" class="section-y relative">
    <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div class="absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]" />
    </div>

    <div class="container-x">
      <SectionHeading
        align="center"
        eyebrow="Services"
        title="What I can build for you"
        description="From a single API to a complete multi-tenant platform — scoped, built, deployed and handed over."
      />

      <div class="mt-6 grid sm:mt-7 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        <article
          v-for="(service, i) in services"
          :key="service.title"
          v-motion
          :initial="{ opacity: 0, y: 28 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 500, delay: (i % 3) * 110 } }"
          class="surface-card glow-border group relative flex flex-col p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
        >
          <span
            class="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500/15 to-accent-400/15 text-brand-400 transition-transform duration-300 group-hover:scale-110"
          >
            <component :is="icons[service.icon]" class="h-5 w-5" />
          </span>

          <h3 class="mt-5 font-display text-lg font-bold">{{ service.title }}</h3>
          <p class="mt-2.5 flex-1 text-sm leading-relaxed text-fg-muted">
            {{ service.description }}
          </p>

          <ul class="mt-5 space-y-2 border-t border-line pt-4">
            <li
              v-for="point in service.points"
              :key="point"
              class="flex items-center gap-2 text-xs font-medium text-fg-muted"
            >
              <Check class="h-3.5 w-3.5 shrink-0 text-accent-400" />
              {{ point }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
