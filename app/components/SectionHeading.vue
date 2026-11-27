<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}>()
</script>

<template>
  <div
    v-motion
    :initial="{ opacity: 0, y: 24 }"
    :visible-once="{ opacity: 1, y: 0, transition: { duration: 500 } }"
    class="max-w-2xl"
    :class="align === 'center' ? 'mx-auto text-center' : ''"
  >
    <span
      class="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-400"
    >
      {{ eyebrow }}
    </span>
    <h2 class="mt-3.5 text-2xl font-bold sm:text-3xl lg:text-[2rem]">
      {{ title }}
    </h2>
    <p v-if="description" class="mt-3 text-sm leading-relaxed text-fg-muted sm:text-base">
      {{ description }}
    </p>
  </div>
</template>
