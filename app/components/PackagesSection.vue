<script setup lang="ts">
import { Package, Github, ArrowUpRight, Copy, Check, Terminal } from 'lucide-vue-next'
import { packages } from '~/data/packages'

const copied = ref<string | null>(null)

async function copyInstall(pkg: string) {
  const cmd = `npm i ${pkg}`
  try {
    await navigator.clipboard.writeText(cmd)
  } catch {
    const area = document.createElement('textarea')
    area.value = cmd
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    document.execCommand('copy')
    document.body.removeChild(area)
  }
  copied.value = pkg
  setTimeout(() => (copied.value = null), 2000)
}
</script>

<template>
  <section id="open-source" class="section-y relative">
    <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        class="absolute left-1/2 top-1/3 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent-400/10 blur-[120px]"
      />
    </div>

    <div class="container-x">
      <SectionHeading
        eyebrow="Open source"
        title="Packages I publish and maintain"
        description="Nuxt modules on npm, used in production and maintained in the open."
      />

      <div class="mt-6 grid sm:mt-7 gap-4 sm:gap-5 lg:grid-cols-2">
        <article
          v-for="(pkg, i) in packages"
          :key="pkg.name"
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 480, delay: i * 110 } }"
          class="surface-card glow-border flex flex-col p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
        >
          <div class="flex items-start gap-3">
            <span
              class="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500/15 to-accent-400/15 text-brand-400"
            >
              <Package class="h-5 w-5" />
            </span>
            <div class="min-w-0 flex-1">
              <h3 class="break-all font-display text-sm font-bold sm:text-base">{{ pkg.name }}</h3>
              <span
                class="mt-1 inline-block rounded-md border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-fg-muted"
              >
                v{{ pkg.version }}
              </span>
            </div>
          </div>

          <p class="mt-4 flex-1 text-sm leading-relaxed text-fg-muted">{{ pkg.description }}</p>

          <ul class="mt-4 flex flex-wrap gap-1.5">
            <li
              v-for="tag in pkg.tags"
              :key="tag"
              class="rounded-md border border-line bg-surface-2 px-2 py-1 text-[11px] font-medium text-fg-muted"
            >
              {{ tag }}
            </li>
          </ul>

          <!-- install command -->
          <button
            type="button"
            class="focus-ring mt-5 flex w-full items-center gap-2 overflow-hidden rounded-xl border border-line bg-surface-2 px-3 py-2.5 text-left transition-colors hover:border-brand-500/60"
            :aria-label="`Copy install command for ${pkg.name}`"
            @click="copyInstall(pkg.install)"
          >
            <Terminal class="h-3.5 w-3.5 shrink-0 text-accent-400" />
            <code class="flex-1 truncate font-mono text-xs text-fg-muted">npm i {{ pkg.install }}</code>
            <component
              :is="copied === pkg.install ? Check : Copy"
              class="h-3.5 w-3.5 shrink-0"
              :class="copied === pkg.install ? 'text-emerald-400' : 'text-fg-muted'"
            />
          </button>

          <div class="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
            <a
              :href="pkg.npmUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-500"
            >
              View on npm
              <ArrowUpRight class="h-3.5 w-3.5" />
            </a>
            <a
              :href="pkg.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-xs font-semibold transition-colors hover:border-brand-500"
            >
              <Github class="h-3.5 w-3.5" />
              Source
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
