/**
 * useSEO - dynamic meta tags, Open Graph, Twitter Cards
 * Updates document head for each route/page
 */

import { watch, onMounted, type Ref } from 'vue'
import { useRoute } from 'vue-router'
import type { SEOConfig } from '@/types'
import { getAbsoluteUrl } from '@/utils'

const DEFAULT_TITLE = 'Constructions Anton'
const DEFAULT_DESCRIPTION = 'Строительство и ремонт под ключ. Качество и надёжность.'

function setMeta(name: string, content: string, isProperty = false) {
  const attr = isProperty ? 'property' : 'name'
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setTitle(title: string) {
  document.title = title ? `${title} | ${DEFAULT_TITLE}` : DEFAULT_TITLE
}

export function useSEO(config: SEOConfig | Ref<SEOConfig>) {
  const route = useRoute()

  function applySEO(meta: SEOConfig) {
    const title = meta.title || DEFAULT_TITLE
    const description = meta.description || DEFAULT_DESCRIPTION
    const url = meta.url ?? getAbsoluteUrl(route.fullPath)
    const image = meta.image ? getAbsoluteUrl(meta.image) : getAbsoluteUrl('/og-image.jpg')
    const type = meta.type ?? 'website'
    const robots = meta.robots ?? 'index, follow'

    setTitle(meta.title)
    setMeta('description', description)
    setMeta('robots', robots)
    setMeta('og:title', title, true)
    setMeta('og:description', description, true)
    setMeta('og:type', type, true)
    setMeta('og:url', url, true)
    setMeta('og:image', image, true)
    setMeta('og:locale', 'ru_RU', true)
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', title)
    setMeta('twitter:description', description)
    setMeta('twitter:image', image)

    if (meta.keywords?.length) {
      setMeta('keywords', meta.keywords.join(', '))
    }
  }

  onMounted(() => {
    const value = typeof config === 'object' && 'value' in config ? (config as Ref<SEOConfig>).value : config as SEOConfig
    applySEO(value)
  })

  watch(
    () => (typeof config === 'object' && 'value' in config ? (config as Ref<SEOConfig>).value : config),
    (value) => value && applySEO(value as SEOConfig),
    { deep: true }
  )

  return { applySEO }
}
