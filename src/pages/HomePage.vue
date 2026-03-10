<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useSEO } from '@/composables'
import AppButton from '@/components/ui/AppButton.vue'
import YandexMap from '@/components/map/YandexMap.vue'

useSEO({
  title: 'Главная',
  description:
    'Constructions Anton — строительство и ремонт под ключ. Качество, надёжность, прозрачные цены.',
  keywords: ['строительство', 'ремонт', 'под ключ', 'Constructions Anton'],
})
</script>

<template>
  <DefaultLayout>
    <article class="home">
      <header class="home__hero">
        <div class="home__hero-content">
          <h1 class="home__title">Constructions Anton</h1>
          <p class="home__lead">
            Строительство и ремонт под ключ. Качество и надёжность для вашего дома и бизнеса.
          </p>
          <nav class="home__cta" aria-label="Действия">
            <AppButton to="/services" variant="primary" size="lg">
              Наши услуги
            </AppButton>
            <AppButton to="/contact" variant="outline" size="lg">
              Связаться с нами
            </AppButton>
          </nav>
        </div>
      </header>

      <section class="home__section" aria-labelledby="features-heading">
        <h2 id="features-heading" class="home__section-title">Почему мы</h2>
        <ul class="home__features" role="list">
          <li class="home__feature">
            <h3>Качество материалов</h3>
            <p>Работаем только с проверенными поставщиками и материалами.</p>
          </li>
          <li class="home__feature">
            <h3>Опытная команда</h3>
            <p>Специалисты с многолетним опытом в строительстве и ремонте.</p>
          </li>
          <li class="home__feature">
            <h3>Прозрачные цены</h3>
            <p>Честная смета без скрытых платежей. Договор и гарантия.</p>
          </li>
        </ul>
      </section>

      <section class="home__section home__section--map" aria-labelledby="map-heading">
        <div class="home__map-inner">
          <h2 id="map-heading" class="home__section-title">Мы на карте</h2>
          <YandexMap />
        </div>
      </section>
    </article>
  </DefaultLayout>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;
@use '@/styles/typography' as *;

/* Hero: full-width background image + dark overlay, responsive */
.home__hero {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
  padding-block: $space-10 $space-12;
  background-color: $color-background;
  background-image: url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1920&q=80');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  @include tablet {
    min-height: 80vh;
    padding-block: $space-12 $space-16;
  }

  @include desktop {
    min-height: 85vh;
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(2, 6, 23, 0.5) 0%,
      rgba(2, 6, 23, 0.75) 50%,
      rgba(2, 6, 23, 0.9) 100%
    );
    z-index: 0;
  }
}

.home__hero-content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 42rem;
  margin-inline: auto;
  padding-inline: $space-4;
  text-align: center;
}

.home__title {
  @include heading-1;
  margin: 0 0 $space-4;
  color: $color-text;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.home__lead {
  @include body-large;
  margin: 0 0 $space-8;
  color: $color-text-muted;
  max-width: 40ch;
  margin-inline: auto;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
}

.home__cta {
  display: flex;
  flex-wrap: wrap;
  gap: $space-4;
  justify-content: center;
}

.home__section {
  margin-top: $space-12;
  padding-top: $space-10;
  border-top: 1px solid $color-border;
}

.home__section-title {
  @include heading-2;
  margin: 0 0 $space-8;
  text-align: center;
}

.home__features {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: $space-8;

  @include tablet {
    grid-template-columns: repeat(3, 1fr);
  }
}

.home__feature {
  padding: $space-6;
  background: $color-background-alt;
  border-radius: 8px;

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

/* Full-bleed секция для карты: карта на 100% ширины экрана */
.home__section--map {
  /* Убираем верхнюю границу, чтобы карта визуально была отдельным блоком */
  border-top: none;
  margin-top: $space-16;
  padding-top: 0;

  /* Хак для выхода за пределы контейнера и растягивания на всю ширину вьюпорта */
  margin-left: calc(50% - 50vw);
  margin-right: calc(50% - 50vw);
  /* Не задаём width: 100vw, чтобы избежать горизонтального скролла из-за ширины вьюпорта со скроллбаром */
}

.home__map-inner {
  /* Контент карты на всю ширину, с внутренними отступами */
  width: 100%;
  box-sizing: border-box;
  padding-inline: $space-4;
  padding-bottom: $space-12;

  @include tablet {
    padding-inline: $space-6;
  }

  @include desktop {
    padding-inline: $space-8;
  }
}
</style>

