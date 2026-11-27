<script setup lang="ts">
import { ArrowUpRight, Github, Lock, Sparkle } from 'lucide-vue-next'
import type { Project } from '~/data/projects'

const props = defineProps<{ project: Project; index: number }>()

const card = ref<HTMLElement | null>(null)

/** Pointer-following spotlight — pure CSS custom properties, no library. */
const onPointerMove = (event: PointerEvent) => {
  const el = card.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  el.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

/** Deterministic gradient per project so cards look varied but stable. */
const covers = [
  'from-brand-500/30 via-violet-gl/20 to-accent-400/30',
  'from-accent-400/30 via-brand-500/20 to-violet-gl/30',
  'from-violet-gl/30 via-accent-400/20 to-brand-500/30',
]
const cover = computed(() => covers[props.index % covers.length])

const hasLinks = computed(() => Boolean(props.project.liveUrl || props.project.githubUrl))
</script>

<template>
  <article
    ref="card"
    class="group surface-card glow-border relative flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1.5"
    @pointermove="onPointerMove"
  >
    <!-- hover spotlight -->
    <div
      class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style="
        background: radial-gradient(
          26rem circle at var(--mx, 50%) var(--my, 50%),
          var(--glow),
          transparent 45%
        );
      "
    />

    <!-- Cover -->
    <div class="relative aspect-[16/9] overflow-hidden border-b border-line">
      <img
        v-if="project.thumbnail"
        :src="project.thumbnail"
        :alt="`${project.title} screenshot`"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div v-else class="relative h-full w-full bg-gradient-to-br" :class="cover">
        <div class="absolute inset-0 grid-backdrop opacity-40" />
        <div class="absolute inset-0 grid place-items-center">
          <span
            class="font-display text-3xl font-extrabold tracking-tight text-fg/80 transition-transform duration-500 group-hover:scale-105"
          >
            {{ project.title.split(' ').map((w) => w[0]).join('').slice(0, 3).toUpperCase() }}
          </span>
        </div>
      </div>

      <span
        class="absolute left-3 top-3 rounded-lg border border-line bg-bg/80 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md"
      >
        {{ project.category }}
      </span>
      <span
        v-if="project.featured"
        class="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-brand-600/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md"
      >
        <Sparkle class="h-3 w-3" />
        Featured
      </span>
    </div>

    <!-- Body -->
    <div class="relative flex flex-1 flex-col p-5">
      <div class="flex items-start justify-between gap-3">
        <h3 class="font-display text-lg font-bold leading-snug">{{ project.title }}</h3>
        <span v-if="project.year" class="shrink-0 pt-1 text-xs text-fg-muted">{{ project.year }}</span>
      </div>

      <p class="mt-2.5 text-sm leading-relaxed text-fg-muted">{{ project.description }}</p>

      <ul v-if="project.highlights?.length" class="mt-4 space-y-1.5">
        <li
          v-for="h in project.highlights"
          :key="h"
          class="flex items-center gap-2 text-xs text-fg-muted"
        >
          <span class="h-1 w-1 shrink-0 rounded-full bg-accent-400" />
          {{ h }}
        </li>
      </ul>

      <ul class="mt-5 flex flex-wrap gap-1.5">
        <li
          v-for="tech in project.technologies"
          :key="tech"
          class="rounded-md border border-line bg-surface-2 px-2 py-1 text-[11px] font-medium text-fg-muted"
        >
          {{ tech }}
        </li>
      </ul>

      <div class="mt-5 flex items-center gap-2 border-t border-line pt-4">
        <a
          v-if="project.liveUrl"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-500"
        >
          Live demo
          <ArrowUpRight class="h-3.5 w-3.5" />
        </a>
        <a
          v-if="project.githubUrl"
          :href="project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-xs font-semibold transition-colors hover:border-brand-500"
        >
          <Github class="h-3.5 w-3.5" />
          Code
        </a>
        <span
          v-if="!hasLinks"
          class="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted"
        >
          <Lock class="h-3.5 w-3.5" />
          Private / client project
        </span>
      </div>
    </div>
  </article>
</template>
