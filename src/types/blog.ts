/**
 * Blog post and listing types
 */

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  image?: string
  imageAlt?: string
  author: string
  publishedAt: string
  tags?: string[]
}

export interface BlogPostListItem
  extends Pick<BlogPost, 'id' | 'slug' | 'title' | 'excerpt' | 'image' | 'imageAlt' | 'publishedAt'> {}
