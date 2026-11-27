<script setup lang="ts">
import { Code2, Server, Layout, Database, Network, Container } from 'lucide-vue-next'
import { skillGroups } from '~/data/skills'

const icons = { Code2, Server, Layout, Database, Network, Container }
</script>

<template>
  <section id="skills" class="section-y relative">
    <div class="container-x">
      <SectionHeading
        eyebrow="Skills"
        title="The toolkit I reach for"
        description="Chosen for maintainability as much as speed — the stacks I've shipped to production and support afterwards."
      />

      <div class="mt-6 grid sm:mt-7 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        <div
          v-for="(group, i) in skillGroups"
          :key="group.title"
          v-motion
          :initial="{ opacity: 0, y: 26 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 480, delay: (i % 3) * 100 } }"
          class="surface-card glow-border p-5 sm:p-6"
        >
          <div class="flex items-center gap-3">
            <span
              class="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500/15 to-accent-400/15 text-brand-400"
            >
              <component :is="icons[group.icon]" class="h-[18px] w-[18px]" />
            </span>
            <h3 class="font-display text-base font-bold">{{ group.title }}</h3>
          </div>

          <ul class="mt-5 flex flex-wrap gap-2">
            <li
              v-for="item in group.items"
              :key="item"
              class="rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-xs font-medium text-fg-muted transition-colors hover:border-brand-500/50 hover:text-fg"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
