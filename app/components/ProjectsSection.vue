<script setup lang="ts">
import { projects } from '~/data/projects'
import type { ProjectCategory } from '~/data/projects'

const activeCategory = ref<ProjectCategory | 'All'>('All')

// Derived from the data so a filter never shows up empty — add a project with
// a new category in app/data/projects.ts and its button appears automatically.
const categories = computed<Array<ProjectCategory | 'All'>>(() => [
  'All',
  ...Array.from(new Set(projects.map((p) => p.category))),
])

const filtered = computed(() =>
  activeCategory.value === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory.value),
)

const countFor = (category: ProjectCategory | 'All') =>
  category === 'All' ? projects.length : projects.filter((p) => p.category === category).length
</script>

<template>
  <section id="work" class="section-y relative">
    <div class="container-x">
      <SectionHeading
        eyebrow="Work"
        title="Selected projects"
        description="Platforms I've designed and built end to end — a mix of client products and in-house systems."
      />

      <!-- Filters -->
      <div
        v-motion
        :initial="{ opacity: 0, y: 16 }"
        :visible-once="{ opacity: 1, y: 0, transition: { duration: 420 } }"
        class="-mx-1 mt-6 flex gap-2 overflow-x-auto px-1 pb-2 sm:flex-wrap sm:overflow-visible"
      >
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          class="focus-ring inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all sm:px-4"
          :class="
            activeCategory === category
              ? 'border-transparent bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-lg shadow-brand-600/20'
              : 'border-line bg-surface text-fg-muted hover:border-brand-500/50 hover:text-fg'
          "
          @click="activeCategory = category"
        >
          {{ category }}
          <span
            class="rounded-md px-1.5 py-0.5 text-[11px]"
            :class="activeCategory === category ? 'bg-white/20' : 'bg-surface-2'"
          >
            {{ countFor(category) }}
          </span>
        </button>
      </div>

      <!-- Grid -->
      <TransitionGroup
        tag="div"
        class="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-4 scale-[0.98]"
        leave-active-class="transition duration-200 ease-in absolute"
        leave-to-class="opacity-0 scale-[0.98]"
        move-class="transition-transform duration-300"
      >
        <ProjectCard
          v-for="(project, index) in filtered"
          :key="project.id"
          :project="project"
          :index="index"
        />
      </TransitionGroup>

      <p class="mt-8 text-center text-sm text-fg-muted">
        Some work sits behind client NDAs — happy to walk through the architecture on a call.
      </p>
    </div>
  </section>
</template>
