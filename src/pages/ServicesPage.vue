<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useSEO } from '@/composables'
import Container from '@/components/ui/Container.vue'

useSEO({
  title: 'Услуги',
  description:
    'Полный спектр строительных и ремонтных работ: отделка, кровля, фундамент, электромонтаж, сантехника.',
  keywords: ['услуги', 'ремонт', 'отделка', 'строительство', 'кровля'],
})
</script>

<template>
  <DefaultLayout>
    <article class="services-page">
      <header class="services-page__header">
        <h1 class="services-page__title">Наши услуги</h1>
        <p class="services-page__lead">
          Строительство, ремонт и отделка под ключ. Работаем с частными и корпоративными заказчиками.
        </p>
      </header>

      <section class="services-page__list" aria-labelledby="services-list-heading">
        <h2 id="services-list-heading" class="visually-hidden">Список услуг</h2>
        <ul class="services-list" role="list">
          <li class="services-list__item">
            <h3>Ремонт и отделка</h3>
            <p>Косметический и капитальный ремонт, отделка квартир и домов.</p>
          </li>
          <li class="services-list__item">
            <h3>Строительство</h3>
            <p>Возведение домов, пристроек, малые архитектурные формы.</p>
          </li>
          <li class="services-list__item">
            <h3>Кровля и фасад</h3>
            <p>Устройство и ремонт кровли, утепление и отделка фасадов.</p>
          </li>
          <li class="services-list__item">
            <h3>Инженерные системы</h3>
            <p>Электромонтаж, сантехника, отопление, вентиляция.</p>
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

.services-page__header {
  margin-bottom: $space-10;
}

.services-page__title {
  @include heading-1;
  margin: 0 0 $space-4;
}

.services-page__lead {
  @include body-large;
  margin: 0;
  color: $color-text-muted;
}

.services-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: $space-6;

  @include tablet {
    grid-template-columns: repeat(2, 1fr);
  }
}

.services-list__item {
  padding: $space-6;
  background: $color-background-alt;
  border-radius: 8px;
  border-left: 4px solid $color-primary;

  h3 {
    @include heading-3;
    margin: 0 0 $space-2;
  }

  p {
    @include body-base;
    margin: 0;
    color: $color-text-muted;
  }
}
</style>
