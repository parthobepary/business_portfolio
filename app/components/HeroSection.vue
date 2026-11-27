<script setup lang="ts">
import { ArrowRight, Download, Github, Linkedin, Facebook, MapPin, Sparkles } from 'lucide-vue-next'
import { site } from '~/data/site'
import { techMarquee } from '~/data/skills'

const iconFor = { Github, Linkedin, Facebook }
const marquee = [...techMarquee, ...techMarquee]
</script>

<template>
  <section id="home" class="relative overflow-hidden pb-10 pt-24 sm:pt-28 lg:pb-14 lg:pt-36">
    <!-- Theme effects: grid + drifting gradient orbs -->
    <div class="pointer-events-none absolute inset-0 -z-10">
      <div class="absolute inset-0 grid-backdrop opacity-60" />
      <div
        class="absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-brand-500/20 blur-[120px] animate-drift"
      />
      <div
        class="absolute -right-20 top-20 h-[24rem] w-[24rem] rounded-full bg-accent-400/15 blur-[120px] animate-float-slow"
      />
    </div>

    <div class="container-x">
      <div class="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <!-- Copy -->
        <div v-motion :initial="{ opacity: 0, y: 28 }" :enter="{ opacity: 1, y: 0, transition: { duration: 600 } }">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-fg-muted"
          >
            <span class="relative flex h-2 w-2">
              <span
                v-if="site.available"
                class="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-pulse-ring"
              />
              <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {{ site.availableText }}
          </span>

          <h1 class="mt-5 text-[1.75rem] font-extrabold leading-[1.12] sm:text-4xl lg:text-5xl xl:text-[3.4rem]">
            Hi, I'm {{ site.name }}.<br />
            <span class="text-gradient">{{ site.headline }}</span>
          </h1>

          <p class="mt-4 max-w-xl text-sm leading-relaxed text-fg-muted sm:mt-5 sm:text-base lg:text-lg">
            {{ site.intro }}
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href="#work"
              class="focus-ring group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-transform hover:-translate-y-0.5"
            >
              View my work
              <ArrowRight class="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              :href="site.resume"
              download
              class="focus-ring inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 py-3 text-sm font-semibold transition-colors hover:border-brand-500"
            >
              <Download class="h-4 w-4" />
              Download CV
            </a>

            <div class="ml-1 flex items-center gap-2">
              <a
                v-for="s in site.socials"
                :key="s.name"
                :href="s.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="s.name"
                class="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-fg-muted transition-colors hover:border-brand-500 hover:text-fg sm:h-11 sm:w-11"
              >
                <component :is="iconFor[s.icon as keyof typeof iconFor]" class="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <p class="mt-6 flex items-center gap-1.5 text-sm text-fg-muted">
            <MapPin class="h-4 w-4" />
            {{ site.location }}
          </p>
        </div>

        <!-- Code card -->
        <div
          v-motion
          :initial="{ opacity: 0, y: 40, scale: 0.96 }"
          :enter="{ opacity: 1, y: 0, scale: 1, transition: { duration: 700, delay: 150 } }"
          class="relative"
        >
          <div class="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-500/25 to-accent-400/20 blur-2xl" />
          <div class="surface-card overflow-hidden shadow-2xl shadow-black/10 animate-float">
            <div class="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
              <span class="h-3 w-3 rounded-full bg-red-400/80" />
              <span class="h-3 w-3 rounded-full bg-amber-400/80" />
              <span class="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span class="ml-2 font-mono text-xs text-fg-muted">developer.ts</span>
            </div>
            <pre class="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed sm:p-5 sm:text-[13px]"><code><span class="text-fg-muted">const</span> <span class="text-accent-400">developer</span> = {
  name: <span class="text-emerald-400">'{{ site.name }}'</span>,
  role: <span class="text-emerald-400">'{{ site.role }}'</span>,
  stack: [<span class="text-emerald-400">'Laravel'</span>, <span class="text-emerald-400">'Nuxt'</span>, <span class="text-emerald-400">'NestJS'</span>],
  focus: <span class="text-emerald-400">'clean architecture'</span>,
  shipping: <span class="text-brand-400">true</span>,
}</code></pre>
          </div>

          <!-- Stats -->
          <div class="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-2">
            <div
              v-for="(stat, i) in site.stats"
              :key="stat.label"
              v-motion
              :initial="{ opacity: 0, y: 16 }"
              :enter="{ opacity: 1, y: 0, transition: { delay: 350 + i * 90 } }"
              class="surface-card px-4 py-3"
            >
              <div class="font-display text-xl font-bold text-gradient">{{ stat.value }}</div>
              <div class="mt-0.5 text-xs text-fg-muted">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tech marquee -->
    <div class="relative mt-9 overflow-hidden border-y border-line bg-surface/50 py-3.5 sm:mt-10">
      <div class="flex w-max animate-marquee gap-8 px-5 sm:gap-10">
        <span
          v-for="(tech, i) in marquee"
          :key="`${tech}-${i}`"
          class="flex shrink-0 items-center gap-2 font-display text-sm font-semibold text-fg-muted"
        >
          <Sparkles class="h-3.5 w-3.5 text-brand-400" />
          {{ tech }}
        </span>
      </div>
      <div class="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div class="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
    </div>
  </section>
</template>
