<script setup lang="ts">
const { init } = useTheme()

// Set the theme class before paint so there is no flash of the wrong palette.
useHead({
  script: [
    {
      innerHTML: `(function(){try{var t=localStorage.getItem('pb-theme');var d=t?t==='dark':!window.matchMedia('(prefers-color-scheme: light)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){document.documentElement.classList.add('dark');}})();`,
      tagPosition: 'head',
    },
  ],
})

onMounted(init)
</script>

<template>
  <div class="min-h-screen bg-bg text-fg antialiased">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white"
    >
      Skip to content
    </a>

    <AppHeader />

    <main id="main">
      <NuxtPage />
    </main>

    <AppFooter />

    <ScrollToTop />
  </div>
</template>
