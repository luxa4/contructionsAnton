<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useSEO } from '@/composables'
import AppButton from '@/components/ui/AppButton.vue'

useSEO({
  title: 'Страница не найдена',
  description: 'Запрашиваемая страница не существует.',
  robots: 'noindex, nofollow',
})
</script>

<template>
  <DefaultLayout>
    <article class="not-found-page">
      <h1 class="not-found-page__title">404</h1>
      <p class="not-found-page__text">Страница не найдена.</p>
      <AppButton to="/" variant="primary" size="lg">
        На главную
      </AppButton>
    </article>
  </DefaultLayout>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;
@use '@/styles/typography' as *;

.not-found-page {
  text-align: center;
  padding: $space-16 $space-4;
}

.not-found-page__title {
  font-size: clamp(4rem, 15vw, 8rem);
  font-weight: $font-weight-bold;
  line-height: 1;
  margin: 0 0 $space-4;
  color: $color-primary;
}

.not-found-page__text {
  @include body-large;
  margin: 0 0 $space-8;
  color: $color-text-muted;
}
</style>
