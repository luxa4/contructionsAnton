<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useSEO } from '@/composables'
import { ContactForm } from '@/features/contact'
import type { ContactFormData } from '@/types'

useSEO({
  title: 'Контакты',
  description:
    'Свяжитесь с Constructions Anton: форма обратной связи, email, телефон. Ответим в ближайшее время.',
  keywords: ['контакты', 'связаться', 'обратная связь'],
})

function onContactSubmit(_data: ContactFormData) {
  // Optional: send to analytics or store
}
</script>

<template>
  <DefaultLayout>
    <article class="contact-page">
      <header class="contact-page__header">
        <h1 class="contact-page__title">Контакты</h1>
        <p class="contact-page__lead">
          Напишите нам — мы ответим в течение рабочего дня и обсудим ваш проект.
        </p>
      </header>

      <section class="contact-page__form" aria-labelledby="form-heading">
        <h2 id="form-heading" class="contact-page__form-title">Форма обратной связи</h2>
        <ContactForm @submit="onContactSubmit" />
      </section>

      <section class="contact-page__info" aria-labelledby="contact-info-heading">
        <h2 id="contact-info-heading" class="contact-page__section-title">Реквизиты</h2>
        <address class="contact-page__address">
          <p><strong>Email:</strong> <a href="mailto:info@constructions-anton.example">info@constructions-anton.example</a></p>
          <p><strong>Телефон:</strong> <a href="tel:+78001234567">+7 (800) 123-45-67</a></p>
          <p><strong>Режим работы:</strong> Пн–Пт 9:00–18:00</p>
        </address>
      </section>
    </article>
  </DefaultLayout>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;
@use '@/styles/typography' as *;

.contact-page__header {
  margin-bottom: $space-10;
}

.contact-page__title {
  @include heading-1;
  margin: 0 0 $space-4;
}

.contact-page__lead {
  @include body-large;
  margin: 0;
  color: $color-text-muted;
}

.contact-page__form {
  margin-bottom: $space-12;
}

.contact-page__form-title {
  @include heading-3;
  margin: 0 0 $space-6;
}

.contact-page__section-title {
  @include heading-2;
  margin: 0 0 $space-4;
}

.contact-page__address {
  font-style: normal;

  p {
    margin: 0 0 $space-2;
    @include body-base;
  }

  a {
    color: $color-primary;
  }
}
</style>
