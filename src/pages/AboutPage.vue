<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useSEO } from '@/composables'
import AppButton from '@/components/ui/AppButton.vue'

useSEO({
  title: 'О нас',
  description:
    'Constructions Anton — команда профессионалов в области строительства и ремонта. Наша история и ценности.',
  keywords: ['о компании', 'Constructions Anton', 'строительная компания'],
})
</script>

<template>
  <DefaultLayout>
    <article class="about-page">
      <header class="about-page__header">
        <h1 class="about-page__title">О нас</h1>
        <p class="about-page__lead">
          Мы занимаемся строительством и ремонтом под ключ и помогаем клиентам реализовать проекты любой сложности.
        </p>
      </header>

      <section class="about-page__section" aria-labelledby="about-values-heading">
        <h2 id="about-values-heading" class="about-page__section-title">Наши принципы</h2>
        <ul class="about-page__values" role="list">
          <li>Качество работ и материалов</li>
          <li>Соблюдение сроков и сметы</li>
          <li>Прозрачные условия сотрудничества</li>
          <li>Гарантия на выполненные работы</li>
        </ul>
      </section>

      <section class="about-page__cta" aria-label="Призыв к действию">
        <p>Готовы обсудить ваш проект?</p>
        <AppButton to="/contact" variant="primary" size="lg">
          Связаться с нами
        </AppButton>
      </section>
    </article>
  </DefaultLayout>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;
@use '@/styles/typography' as *;

.about-page__header {
  margin-bottom: $space-10;
}

.about-page__title {
  @include heading-1;
  margin: 0 0 $space-4;
}

.about-page__lead {
  @include body-large;
  margin: 0;
  color: $color-text-muted;
}

.about-page__section {
  margin-top: $space-10;
}

.about-page__section-title {
  @include heading-2;
  margin: 0 0 $space-6;
}

.about-page__values {
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    @include body-base;
    padding: $space-2 0;
    padding-left: $space-6;
    position: relative;

    &::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: $color-success;
      font-weight: $font-weight-bold;
    }
  }
}

.about-page__cta {
  margin-top: $space-12;
  padding: $space-8;
  background: $color-background-alt;
  border-radius: 8px;
  text-align: center;

  p {
    margin: 0 0 $space-4;
    @include body-large;
  }
}
</style>
