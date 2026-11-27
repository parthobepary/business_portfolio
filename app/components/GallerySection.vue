<script setup lang="ts">
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-vue-next'
import { photos } from '~/data/gallery'

/* Lightbox — plain client-side state, no library, no network. */
const openIndex = ref<number | null>(null)
const isOpen = computed(() => openIndex.value !== null)

const current = computed(() => (openIndex.value === null ? null : photos[openIndex.value]))

function open(i: number) {
  openIndex.value = i
}
function close() {
  openIndex.value = null
}
function next() {
  if (openIndex.value === null) return
  openIndex.value = (openIndex.value + 1) % photos.length
}
function prev() {
  if (openIndex.value === null) return
  openIndex.value = (openIndex.value - 1 + photos.length) % photos.length
}

function onKey(e: KeyboardEvent) {
  if (!isOpen.value) return
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight') next()
  else if (e.key === 'ArrowLeft') prev()
}

// Lock page scroll while the lightbox is open.
watch(isOpen, (open) => {
  if (import.meta.client) document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  if (import.meta.client) document.body.style.overflow = ''
})

/* Swipe between photos on touch devices. */
const touchX = ref(0)
const onTouchStart = (e: TouchEvent) => (touchX.value = e.changedTouches[0]?.clientX ?? 0)
const onTouchEnd = (e: TouchEvent) => {
  const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.value
  if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
}
</script>

<template>
  <section id="gallery" class="section-y relative">
    <div class="container-x">
      <SectionHeading
        eyebrow="Gallery"
        title="Behind the work"
        description="The office, the team and the people I build with."
      />

      <div class="mt-6 grid auto-rows-[160px] grid-cols-2 gap-3 sm:mt-7 sm:auto-rows-[200px] sm:grid-cols-3 sm:gap-4 lg:auto-rows-[220px] lg:grid-cols-4">
        <button
          v-for="(photo, i) in photos"
          :key="photo.id"
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :visible-once="{ opacity: 1, y: 0, transition: { duration: 450, delay: (i % 4) * 90 } }"
          type="button"
          class="focus-ring group relative overflow-hidden rounded-xl border border-line bg-surface-2"
          :class="photo.orientation === 'portrait' ? 'row-span-2' : ''"
          :aria-label="`Open photo: ${photo.caption}`"
          @click="open(i)"
        >
          <img
            :src="photo.thumb"
            :alt="photo.caption"
            :width="photo.width"
            :height="photo.height"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          />

          <span
            class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          />
          <span
            class="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-left opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <span class="text-xs font-semibold text-white drop-shadow">{{ photo.caption }}</span>
            <Expand class="h-4 w-4 shrink-0 text-white/90" />
          </span>
        </button>
      </div>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isOpen && current"
          class="fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          :aria-label="current.caption"
          @click.self="close()"
          @touchstart.passive="onTouchStart"
          @touchend.passive="onTouchEnd"
        >
          <!-- top bar -->
          <div class="flex items-center justify-between gap-4 p-4">
            <span class="text-sm font-medium text-white/80">
              {{ (openIndex ?? 0) + 1 }} / {{ photos.length }}
            </span>
            <button
              type="button"
              class="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-white/20 text-white transition-colors hover:bg-white/10"
              aria-label="Close"
              @click="close()"
            >
              <X class="h-5 w-5" />
            </button>
          </div>

          <!-- image -->
          <div class="flex min-h-0 flex-1 items-center justify-center px-3 pb-2" @click.self="close()">
            <img
              :key="current.id"
              :src="current.full"
              :alt="current.caption"
              class="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
            />
          </div>

          <!-- controls -->
          <div class="flex items-center justify-center gap-4 p-4">
            <button
              type="button"
              class="focus-ring grid h-11 w-11 place-items-center rounded-xl border border-white/20 text-white transition-colors hover:bg-white/10"
              aria-label="Previous photo"
              @click="prev()"
            >
              <ChevronLeft class="h-5 w-5" />
            </button>
            <p class="max-w-[60vw] truncate text-center text-sm text-white/90">
              {{ current.caption }}
            </p>
            <button
              type="button"
              class="focus-ring grid h-11 w-11 place-items-center rounded-xl border border-white/20 text-white transition-colors hover:bg-white/10"
              aria-label="Next photo"
              @click="next()"
            >
              <ChevronRight class="h-5 w-5" />
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
