<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useSEO } from '@/composables'
import { ref, computed } from 'vue'
import type { BlogPostListItem } from '@/types'
import AppButton from '@/components/ui/AppButton.vue'

useSEO({
  title: 'Блог',
  description: 'Статьи о строительстве, ремонте и отделке. Советы и кейсы от Constructions Anton.',
  type: 'website',
})

// Mock data - replace with useFetch or store
const posts = ref<BlogPostListItem[]>([
  {
    id: '1',
    slug: 'kak-vybrat-materialy',
    title: 'Как выбрать материалы для ремонта',
    excerpt: 'Краткое руководство по выбору отделочных материалов и поставщиков.',
    image: undefined,
    imageAlt: undefined,
    publishedAt: '2025-03-01',
  },
  {
    id: '2',
    slug: 'uteplenie-fasada',
    title: 'Утепление фасада: технологии и цены',
    excerpt: 'Обзор способов утепления и ориентиры по стоимости под ключ.',
    image: undefined,
    imageAlt: undefined,
    publishedAt: '2025-02-15',
  },
])

const sortedPosts = computed(() =>
  [...posts.value].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
)
</script>

<template>
  <DefaultLayout>
    <article class="blog-page">
      <header class="blog-page__header">
        <h1 class="blog-page__title">Блог</h1>
        <p class="blog-page__lead">
          Полезные статьи о строительстве, ремонте и отделке.
        </p>
      </header>

      <section class="blog-page__list" aria-labelledby="blog-list-heading">
        <h2 id="blog-list-heading" class="visually-hidden">Список статей</h2>
        <ul class="post-list" role="list">
          <li
            v-for="post in sortedPosts"
            :key="post.id"
            class="post-list__item"
          >
            <article class="post-card">
              <h3 class="post-card__title">
                <RouterLink :to="`/blog/${post.slug}`" class="post-card__link">
                  {{ post.title }}
                </RouterLink>
              </h3>
              <p class="post-card__excerpt">{{ post.excerpt }}</p>
              <p class="post-card__meta">
                <time :datetime="post.publishedAt">
                  {{ new Date(post.publishedAt).toLocaleDateString('ru-RU') }}
                </time>
              </p>
              <AppButton
                :to="`/blog/${post.slug}`"
                variant="ghost"
                size="sm"
              >
                Читать
              </AppButton>
            </article>
          </li>
        </ul>
      </section>
    </article>
  </DefaultLayout>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;
@use '@/styles/typography' as *;

.visually-hidden {
  @include visually-hidden;
}

.blog-page__header {
  margin-bottom: $space-10;
}

.blog-page__title {
  @include heading-1;
  margin: 0 0 $space-4;
}

.blog-page__lead {
  @include body-large;
  margin: 0;
  color: $color-text-muted;
}

.post-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: $space-8;
}

.post-card {
  padding: $space-6;
  background: $color-background-alt;
  border-radius: 8px;
  border: 1px solid $color-border;
}

.post-card__title {
  margin: 0 0 $space-2;
  @include heading-3;
}

.post-card__link {
  color: $color-text;
  text-decoration: none;

  &:hover {
    color: $color-primary;
  }
}

.post-card__excerpt {
  @include body-base;
  margin: 0 0 $space-3;
  color: $color-text-muted;
}

.post-card__meta {
  font-size: $font-size-sm;
  color: $color-text-muted;
  margin: 0 0 $space-4;
}

.post-card__meta time {
  font-variant-numeric: tabular-nums;
}
</style>
