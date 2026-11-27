<script setup lang="ts">
import { ArrowUp, Github, Linkedin, Facebook } from 'lucide-vue-next'
import { site, navLinks } from '~/data/site'

const iconFor = { Github, Linkedin, Facebook }
const year = new Date().getFullYear()

const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <footer class="relative border-t border-line bg-surface/40">
    <div class="container-x py-9 sm:py-10">
      <div class="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div class="max-w-sm">
          <div class="flex items-center gap-3">
            <span
              class="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 via-violet-gl to-accent-400 font-display text-sm font-bold text-white"
            >
              {{ site.initials }}
            </span>
            <div>
              <div class="font-display text-sm font-bold">{{ site.name }}</div>
              <div class="text-xs text-fg-muted">{{ site.stack }}</div>
            </div>
          </div>
          <p class="mt-4 text-sm leading-relaxed text-fg-muted">
            Building scalable web products end to end — from database schema to the interface people
            actually use.
          </p>
          <div class="mt-5 flex gap-2">
            <a
              v-for="s in site.socials"
              :key="s.name"
              :href="s.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="s.name"
              class="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-line text-fg-muted transition-colors hover:border-brand-500 hover:text-fg"
            >
              <component :is="iconFor[s.icon as keyof typeof iconFor]" class="h-4 w-4" />
            </a>
          </div>
        </div>

        <nav class="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:grid-cols-3 md:gap-x-14">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="focus-ring rounded text-sm text-fg-muted transition-colors hover:text-fg"
          >
            {{ link.label }}
          </a>
        </nav>
      </div>

      <div
        class="mt-8 flex flex-col items-center justify-between gap-4 border-t border-line pt-5 sm:flex-row"
      >
        <p class="text-xs text-fg-muted">
          © {{ year }} {{ site.name }}. Built with Nuxt 4, Vue 3 and Tailwind CSS 4.
        </p>
        <button
          type="button"
          class="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-fg-muted transition-colors hover:border-brand-500 hover:text-fg"
          @click="toTop"
        >
          <ArrowUp class="h-3.5 w-3.5" />
          Back to top
        </button>
      </div>
    </div>
  </footer>
</template>
