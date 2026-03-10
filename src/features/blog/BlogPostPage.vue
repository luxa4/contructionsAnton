<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useSEO } from '@/composables'
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import type { BlogPost } from '@/types'

useSEO({
  title: 'Статья',
  description: '',
})

const route = useRoute()
const slug = computed(() => route.params.slug as string)

// Mock post - replace with useFetch(`/api/posts/${slug}`)
const post = computed<BlogPost | null>(() => ({
  id: '1',
  slug: slug.value,
  title: 'Как выбрать материалы для ремонта',
  excerpt: 'Краткое руководство по выбору отделочных материалов.',
  content: `
    <p>В этой статье мы расскажем, на что обращать внимание при выборе материалов для ремонта квартиры или дома.</p>
    <h3>Качество и сертификаты</h3>
    <p>Всегда проверяйте наличие сертификатов и документов у поставщика. Качественные материалы имеют маркировку и срок годности.</p>
    <h3>Бюджет и сроки</h3>
    <p>Заложите в смету запас 10–15% на непредвиденные расходы. Уточняйте сроки доставки.</p>
  `,
  author: 'Constructions Anton',
  publishedAt: '2025-03-01',
}))
</script>

<template>
  <DefaultLayout>
    <article v-if="post" class="blog-post-page">
      <header class="blog-post-page__header">
        <h1 class="blog-post-page__title">{{ post.title }}</h1>
        <p class="blog-post-page__meta">
          <time :datetime="post.publishedAt">
            {{ new Date(post.publishedAt).toLocaleDateString('ru-RU') }}
          </time>
          <span aria-hidden="true"> · </span>
          <span>{{ post.author }}</span>
        </p>
      </header>
      <div class="blog-post-page__content prose" v-html="post.content" />
      <footer class="blog-post-page__footer">
        <RouterLink to="/blog" class="blog-post-page__back">← К списку статей</RouterLink>
      </footer>
    </article>
    <div v-else class="blog-post-page blog-post-page--loading">
      <p>Загрузка...</p>
    </div>
  </DefaultLayout>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;
@use '@/styles/typography' as *;

.blog-post-page__header {
  margin-bottom: $space-8;
}

.blog-post-page__title {
  @include heading-1;
  margin: 0 0 $space-3;
}

.blog-post-page__meta {
  font-size: $font-size-sm;
  color: $color-text-muted;
  margin: 0;
}

.blog-post-page__content {
  @include body-base;

  :deep(h3) {
    @include heading-3;
    margin: $space-6 0 $space-2;
  }

  :deep(p) {
    margin: 0 0 $space-4;
  }
}

.blog-post-page__footer {
  margin-top: $space-10;
  padding-top: $space-6;
  border-top: 1px solid $color-border;
}

.blog-post-page__back {
  font-weight: $font-weight-medium;
}

.blog-post-page--loading {
  padding: $space-12;
  text-align: center;
  color: $color-text-muted;
}
</style>
