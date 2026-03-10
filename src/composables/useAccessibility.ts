/**
 * useAccessibility - focus trap, announcer, reduced motion
 * WCAG-oriented helpers
 */

import { ref, onMounted, onUnmounted } from 'vue'

const LIVE_REGION_ID = 'a11y-live-region'

function getLiveRegion(): HTMLDivElement {
  let el = document.getElementById(LIVE_REGION_ID) as HTMLDivElement | null
  if (!el) {
    el = document.createElement('div')
    el.id = LIVE_REGION_ID
    el.setAttribute('aria-live', 'polite')
    el.setAttribute('aria-atomic', 'true')
    el.className = 'sr-only'
    Object.assign(el.style, {
      position: 'absolute',
      width: '1px',
      height: '1px',
      padding: 0,
      margin: '-1px',
      overflow: 'hidden',
      clip: 'rect(0,0,0,0)',
      border: 0,
    })
    document.body.appendChild(el)
  }
  return el
}

export function useAccessibility() {
  const prefersReducedMotion = ref(false)

  function announce(message: string, priority: 'polite' | 'assertive' = 'polite') {
    const region = getLiveRegion()
    region.setAttribute('aria-live', priority)
    region.textContent = ''
    requestAnimationFrame(() => {
      region.textContent = message
    })
  }

  function checkReducedMotion() {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = query.matches
    return query.matches
  }

  let removeListener: (() => void) | undefined

  onMounted(() => {
    checkReducedMotion()
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = () => {
      prefersReducedMotion.value = query.matches
    }
    query.addEventListener('change', handler)
    removeListener = () => query.removeEventListener('change', handler)
  })

  onUnmounted(() => {
    removeListener?.()
  })

  return {
    announce,
    prefersReducedMotion,
    checkReducedMotion,
  }
}
