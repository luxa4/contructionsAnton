/**
 * useBreakpoints - reactive breakpoints matching design system
 * Uses VueUse useBreakpoints with our tokens
 */

import { useBreakpoints as useVueUseBreakpoints } from '@vueuse/core'

const breakpoints = {
  mobile: 320,
  tablet: 768,
  desktop: 1024,
  wide: 1440,
} as const

export function useBreakpoints() {
  const { greaterOrEqual, smaller } = useVueUseBreakpoints(breakpoints)

  const isMobile = smaller('tablet')
  const isTablet = greaterOrEqual('tablet')
  const isDesktop = greaterOrEqual('desktop')
  const isWide = greaterOrEqual('wide')

  return {
    breakpoints,
    isMobile,
    isTablet,
    isDesktop,
    isWide,
    greaterOrEqual,
    smaller,
  }
}
