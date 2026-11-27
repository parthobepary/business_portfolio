/**
 * Client-side theme toggle. Persists to localStorage, falls back to the
 * OS preference. No server involvement — the initial class is applied by an
 * inline script in app.vue to avoid a flash of the wrong theme.
 */
export type Theme = 'light' | 'dark'

const theme = ref<Theme>('dark')

export function useTheme() {
  const apply = (value: Theme) => {
    theme.value = value
    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', value === 'dark')
      try {
        localStorage.setItem('pb-theme', value)
      } catch {
        /* private mode — ignore */
      }
    }
  }

  const init = () => {
    if (!import.meta.client) return
    let stored: string | null = null
    try {
      stored = localStorage.getItem('pb-theme')
    } catch {
      /* ignore */
    }
    if (stored === 'light' || stored === 'dark') {
      apply(stored)
      return
    }
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
    apply(prefersLight ? 'light' : 'dark')
  }

  const toggle = () => apply(theme.value === 'dark' ? 'light' : 'dark')

  return { theme: readonly(theme), toggle, init }
}
