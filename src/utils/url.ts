/**
 * Build full URL for Open Graph / canonical
 */
export function getAbsoluteUrl(path: string): string {
  if (typeof window === 'undefined') {
    return path
  }
  const base = window.location.origin
  return path.startsWith('http') ? path : `${base}${path.startsWith('/') ? '' : '/'}${path}`
}
