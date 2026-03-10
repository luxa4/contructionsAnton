<script setup lang="ts">
import { useAppStore } from '@/store'

const store = useAppStore()
</script>

<template>
  <footer class="app-footer" role="contentinfo">
    <div class="app-footer__inner">
      <section class="app-footer__section" aria-labelledby="footer-nav-heading">
        <h2 id="footer-nav-heading" class="app-footer__heading">Навигация</h2>
        <nav aria-label="Подвал сайта">
          <ul class="app-footer__nav" role="list">
            <li><RouterLink to="/">Главная</RouterLink></li>
            <li><RouterLink to="/services">Услуги</RouterLink></li>
            <li><RouterLink to="/blog">Блог</RouterLink></li>
            <li><RouterLink to="/about">О нас</RouterLink></li>
            <li><RouterLink to="/contact">Контакты</RouterLink></li>
          </ul>
        </nav>
      </section>
      <section class="app-footer__section" aria-labelledby="footer-contact-heading">
        <h2 id="footer-contact-heading" class="app-footer__heading">Контакты</h2>
        <address class="app-footer__address">
          <p>Email: <a href="mailto:info@constructions-anton.example">info@constructions-anton.example</a></p>
          <p>Тел: <a href="tel:+78001234567">+7 (800) 123-45-67</a></p>
        </address>
      </section>
      <p class="app-footer__copy">
        © {{ new Date().getFullYear() }} Constructions Anton. Все права защищены.
      </p>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;

.app-footer {
  margin-top: auto;
  background: $color-background-alt;
  border-top: 1px solid $color-border;
  padding-block: $space-10;
}

.app-footer__inner {
  @include container;
  display: grid;
  gap: $space-8;

  @include tablet {
    grid-template-columns: 1fr 1fr;
    gap: $space-10;
  }

  @include desktop {
    grid-template-columns: 1fr 1fr auto;
    align-items: start;
  }
}

.app-footer__heading {
  margin: 0 0 $space-3;
  font-size: $font-size-sm;
  font-weight: $font-weight-semibold;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: $color-text-muted;
}

.app-footer__nav {
  list-style: none;
  margin: 0;
  padding: 0;

  li + li {
    margin-top: $space-2;
  }

  a {
    color: $color-text;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
      color: $color-primary;
    }
  }
}

.app-footer__address {
  font-style: normal;
  margin: 0;

  p {
    margin: 0 0 $space-2;
  }

  a {
    color: $color-text;
  }
}

.app-footer__copy {
  margin: 0;
  font-size: $font-size-sm;
  color: $color-text-muted;

  @include desktop {
    text-align: right;
  }
}
</style>
