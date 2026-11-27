/**
 * Highlights the nav item for whichever section is currently in view.
 * IntersectionObserver only — runs entirely in the browser.
 */
export function useScrollSpy(ids: string[], offset = 120) {
  const active = ref(ids[0] ?? '')

  onMounted(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!sections.length) return

    const onScroll = () => {
      const pos = window.scrollY + offset
      let current = sections[0]!.id

      for (const section of sections) {
        if (section.offsetTop <= pos) current = section.id
      }

      // Pin the last section once the page is scrolled to the bottom.
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
        current = sections[sections.length - 1]!.id
      }

      active.value = current
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    onBeforeUnmount(() => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    })
  })

  return { active }
}
