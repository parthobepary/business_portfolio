<script setup lang="ts">
import { Briefcase, GraduationCap } from 'lucide-vue-next'
import { timeline } from '~/data/experience'
</script>

<template>
  <section id="experience" class="section-y relative">
    <div class="container-x">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've been building"
        description="Four years of shipping production software, plus the degree that started it."
      />

      <div class="relative mt-6 pl-7 sm:mt-7 sm:pl-10">
        <!-- rail -->
        <span
          class="absolute left-[11px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-brand-500 via-violet-gl to-transparent sm:left-[15px]"
        />

        <div
          v-for="(item, i) in timeline"
          :key="`${item.role}-${item.org}`"
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 520, delay: i * 120 } }"
          class="relative pb-7 last:pb-0 sm:pb-8"
        >
          <!-- node -->
          <span
            class="absolute -left-8 top-1 grid h-6 w-6 place-items-center rounded-full border border-line bg-surface sm:-left-10 sm:h-8 sm:w-8"
          >
            <component
              :is="item.type === 'education' ? GraduationCap : Briefcase"
              class="h-3 w-3 text-brand-400 sm:h-4 sm:w-4"
            />
          </span>

          <div class="surface-card glow-border p-5 sm:p-6">
            <div class="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <div>
                <h3 class="font-display text-lg font-bold">{{ item.role }}</h3>
                <p class="mt-0.5 text-sm font-semibold text-brand-400">{{ item.org }}</p>
              </div>
              <span
                class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-fg-muted"
              >
                <span
                  v-if="item.current"
                  class="h-1.5 w-1.5 rounded-full bg-emerald-400"
                  aria-hidden="true"
                />
                {{ item.period }}
              </span>
            </div>

            <ul class="mt-4 space-y-2">
              <li
                v-for="point in item.points"
                :key="point"
                class="flex items-start gap-2.5 text-sm leading-relaxed text-fg-muted"
              >
                <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-400" />
                <span>{{ point }}</span>
              </li>
            </ul>

            <ul v-if="item.tags?.length" class="mt-5 flex flex-wrap gap-1.5">
              <li
                v-for="tag in item.tags"
                :key="tag"
                class="rounded-md border border-line bg-surface-2 px-2 py-1 text-[11px] font-medium text-fg-muted"
              >
                {{ tag }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
