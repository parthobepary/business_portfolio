<script setup lang="ts">
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-vue-next'
import { navLinks, site } from '~/data/site'

const open = ref(false)
const scrolled = ref(false)
const { theme, toggle } = useTheme()

// '#home' is not a nav item any more, but the spy needs it so no link is
// highlighted while the hero is on screen.
const sectionIds = ['home', ...navLinks.map((l) => l.href.replace('#', ''))]
const { active } = useScrollSpy(sectionIds)

const onScroll = () => {
  scrolled.value = window.scrollY > 12
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

// Lock body scroll while the mobile menu is open.
watch(open, (isOpen) => {
  if (import.meta.client) document.body.style.overflow = isOpen ? 'hidden' : ''
})

onBeforeUnmount(() => {
  if (import.meta.client) document.body.style.overflow = ''
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
    :class="
      scrolled || open
        ? 'border-b border-line bg-bg/80 backdrop-blur-xl'
        : 'border-b border-transparent'
    "
  >
    <div class="container-x flex h-16 items-center justify-between gap-3 sm:h-[72px]">
      <!-- Brand -->
      <a href="#home" class="focus-ring group flex items-center gap-3 rounded-lg" @click="open = false">
        <span
          class="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 via-violet-gl to-accent-400 font-display text-sm font-bold text-white shadow-lg shadow-brand-500/25 sm:h-10 sm:w-10"
        >
          {{ site.initials }}
        </span>
        <span class="block">
          <span class="block font-display text-[13px] font-bold leading-tight sm:text-sm">{{ site.name }}</span>
          <span class="hidden text-xs text-fg-muted sm:block">{{ site.role }}</span>
        </span>
      </a>

      <!-- Desktop nav -->
      <nav class="hidden items-center gap-1 lg:flex">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="focus-ring relative rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          :class="
            active === link.href.replace('#', '')
              ? 'text-fg'
              : 'text-fg-muted hover:text-fg'
          "
        >
          {{ link.label }}
          <span
            v-if="active === link.href.replace('#', '')"
            class="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-brand-500 to-accent-400"
          />
        </a>
      </nav>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="focus-ring grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-surface text-fg-muted transition-colors hover:text-fg sm:h-10 sm:w-10"
          :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="toggle"
        >
          <ClientOnly>
            <Sun v-if="theme === 'dark'" class="h-[18px] w-[18px]" />
            <Moon v-else class="h-[18px] w-[18px]" />
            <template #fallback><Moon class="h-[18px] w-[18px]" /></template>
          </ClientOnly>
        </button>

        <a
          href="#contact"
          class="focus-ring hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-transform hover:-translate-y-0.5 md:inline-flex"
        >
          Hire me
          <ArrowUpRight class="h-4 w-4" />
        </a>

        <button
          type="button"
          class="focus-ring grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-surface text-fg sm:h-10 sm:w-10 lg:hidden"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          :aria-expanded="open"
          @click="open = !open"
        >
          <X v-if="open" class="h-5 w-5" />
          <Menu v-else class="h-5 w-5" />
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-3 opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="-translate-y-3 opacity-0"
    >
      <nav
        v-if="open"
        class="border-t border-line bg-bg/95 backdrop-blur-xl lg:hidden"
      >
        <div class="container-x flex flex-col gap-1 py-4">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="focus-ring rounded-xl px-4 py-3 text-base font-medium transition-colors"
            :class="
              active === link.href.replace('#', '')
                ? 'bg-surface-2 text-fg'
                : 'text-fg-muted hover:bg-surface hover:text-fg'
            "
            @click="open = false"
          >
            {{ link.label }}
          </a>
          <a
            href="#contact"
            class="focus-ring mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 px-4 py-3 text-base font-semibold text-white"
            @click="open = false"
          >
            Hire me
            <ArrowUpRight class="h-4 w-4" />
          </a>
        </div>
      </nav>
    </Transition>
  </header>
</template>
