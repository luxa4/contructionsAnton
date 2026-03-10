/**
 * SEO meta types for useSEO composable
 */

export interface SEOConfig {
  title: string
  description: string
  image?: string
  url?: string
  type?: 'website' | 'article'
  robots?: 'index, follow' | 'noindex, nofollow'
  keywords?: string[]
}

export interface OpenGraphMeta {
  'og:title': string
  'og:description': string
  'og:type': string
  'og:url'?: string
  'og:image'?: string
  'og:locale'?: string
}

export interface TwitterCardMeta {
  'twitter:card': 'summary_large_image' | 'summary'
  'twitter:title': string
  'twitter:description': string
  'twitter:image'?: string
}
