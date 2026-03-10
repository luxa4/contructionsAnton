/**
 * useScroll - scroll position and scroll-to with VueUse
 */

import { ref, type Ref } from 'vue'
import { useScroll as useVueUseScroll } from '@vueuse/core'

export function useScroll(target?: Ref<HTMLElement | null> | null) {
  const scrollTarget = target ?? ref(
    typeof document !== 'undefined' ? document.documentElement : null
  ) as Ref<HTMLElement | null>
  const { x, y, isScrolling, directions } = useVueUseScroll(scrollTarget, {
    behavior: 'smooth',
  })
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function scrollToSelector(selector: string) {
    const targetEl = document.querySelector(selector)
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return {
    x,
    y,
    isScrolling,
    directions,
    scrollToTop,
    scrollToSelector,
  }
}
