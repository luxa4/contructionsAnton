<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@/store'
import AppNav from '@/components/navigation/AppNav.vue'
import MobileNav from '@/components/navigation/MobileNav.vue'
import AppLogo from '@/components/ui/AppLogo.vue'

const store = useAppStore()
const isMobileMenuOpen = computed(() => store.isNavOpen)

function toggleNav() {
  store.toggleNav()
}
</script>

<template>
  <header class="app-header" role="banner">
    <div class="app-header__inner">
      <RouterLink to="/" class="app-header__logo" aria-label="Constructions Anton — на главную">
        <AppLogo />
      </RouterLink>

      <nav
        class="app-header__nav app-header__nav--desktop"
        aria-label="Основная навигация"
      >
        <AppNav />
      </nav>

      <button
        type="button"
        class="app-header__toggle"
        :aria-label="isMobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
        :aria-expanded="isMobileMenuOpen"
        aria-controls="mobile-nav"
        @click="toggleNav"
      >
        <span class="app-header__toggle-icon" aria-hidden="true">
          <span v-if="!isMobileMenuOpen">☰</span>
          <span v-else>✕</span>
        </span>
      </button>
    </div>

    <MobileNav id="mobile-nav" :open="isMobileMenuOpen" />
  </header>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;

.app-header {
  position: sticky;
  top: 0;
  z-index: $z-sticky;
  background: rgba(15, 23, 42, 0.9);
  border-bottom: 1px solid $color-border;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.app-header__inner {
  @include container;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $space-4;
  min-height: 3.5rem;

  @include tablet {
    min-height: 4rem;
  }
}

.app-header__logo {
  display: flex;
  align-items: center;
  color: $color-text;
  text-decoration: none;
  font-weight: $font-weight-bold;
  font-size: $font-size-lg;

  &:hover {
    text-decoration: none;
    color: $color-primary;
  }

  @include focus-ring-visible;
}

.app-header__nav--desktop {
  display: none;

  @include desktop {
    display: block;
  }
}

.app-header__toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: none;
  background: transparent;
  color: $color-text;
  font-size: 1.5rem;
  border-radius: 4px;
  transition: background $transition-fast, color $transition-fast;

  &:hover {
    background: $color-background-alt;
    color: $color-primary;
  }

  @include desktop {
    display: none;
  }
}

.app-header__toggle-icon {
  line-height: 1;
}
</style>
