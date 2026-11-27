<script setup lang="ts">
import { ArrowUp } from 'lucide-vue-next'

/**
 * Floating "back to top" button — appears once the visitor has scrolled
 * past roughly one screen. Client-side only, no dependencies.
 */
const visible = ref(false)
const progress = ref(0)

function onScroll() {
  const scrolled = window.scrollY
  const max = document.documentElement.scrollHeight - window.innerHeight
  visible.value = scrolled > window.innerHeight * 0.8
  progress.value = max > 0 ? Math.min(scrolled / max, 1) : 0
}

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})

// Circumference of the r=18 progress ring.
const CIRCUMFERENCE = 2 * Math.PI * 18
const dashOffset = computed(() => CIRCUMFERENCE * (1 - progress.value))
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 translate-y-3 scale-90"
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="opacity-0 translate-y-3 scale-90"
  >
    <button
      v-show="visible"
      type="button"
      class="focus-ring group fixed bottom-5 right-4 z-40 grid h-12 w-12 place-items-center rounded-full border border-line bg-surface/90 text-fg shadow-xl shadow-black/20 backdrop-blur-md transition-colors hover:border-brand-500 sm:bottom-7 sm:right-6"
      aria-label="Scroll back to top"
      @click="toTop"
    >
      <!-- reading-progress ring -->
      <svg class="pointer-events-none absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r="18" fill="none" stroke="var(--line)" stroke-width="2" />
        <circle
          cx="22"
          cy="22"
          r="18"
          fill="none"
          stroke="url(#toTopGradient)"
          stroke-width="2"
          stroke-linecap="round"
          :stroke-dasharray="CIRCUMFERENCE"
          :stroke-dashoffset="dashOffset"
          style="transition: stroke-dashoffset 120ms linear"
        />
        <defs>
          <linearGradient id="toTopGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="var(--color-brand-500)" />
            <stop offset="100%" stop-color="var(--color-accent-400)" />
          </linearGradient>
        </defs>
      </svg>

      <ArrowUp class="h-[18px] w-[18px] transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  </Transition>
</template>
