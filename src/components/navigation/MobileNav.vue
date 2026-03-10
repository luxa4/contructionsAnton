<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useScrollLock } from '@vueuse/core'
import AppNav from '@/components/navigation/AppNav.vue'
import { useAppStore } from '@/store'

const props = defineProps<{ open: boolean }>()
const store = useAppStore()

// Lock body scroll when menu is open (fullscreen overlay)
const bodyRef = ref<HTMLElement | null>(null)
onMounted(() => {
  bodyRef.value = document.body
})
const isLocked = useScrollLock(bodyRef)
watch(
  () => props.open,
  (value) => {
    isLocked.value = value
  },
  { immediate: true }
)
</script>

<template>
  <Transition name="mobile-nav">
    <nav
      v-if="open"
      id="mobile-nav"
      class="mobile-nav"
      aria-label="Мобильное меню"
      aria-hidden="false"
      role="navigation"
    >
      <div
        class="mobile-nav__backdrop"
        aria-hidden="true"
        @click="store.closeNav()"
      />
      <div class="mobile-nav__content">
        <button
          type="button"
          class="mobile-nav__close"
          aria-label="Закрыть меню"
          @click="store.closeNav()"
        >
          <span aria-hidden="true">×</span>
        </button>
        <AppNav class="mobile-nav__list" />
      </div>
    </nav>
  </Transition>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;

$menu-duration: 250ms;
$ease-out: cubic-bezier(0.4, 0, 0.2, 1);

.mobile-nav {
  position: fixed;
  inset: 0;
  z-index: $z-modal;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  pointer-events: auto;

  @include desktop {
    display: none;
  }
}

.mobile-nav__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(2, 6, 23);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.mobile-nav__content {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: $space-8;
}

.mobile-nav__close {
  position: absolute;
  top: $space-4;
  right: $space-4;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: none;
  background: $color-background-alt;
  color: $color-text;
  font-size: 1.75rem;
  line-height: 1;
  border-radius: 8px;
  cursor: pointer;
  transition: background $transition-fast, color $transition-fast;

  &:hover {
    background: $color-primary-light;
    color: $color-primary;
  }

  @include focus-ring-visible;
}

.mobile-nav__list {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: $space-2;
  list-style: none;
  margin: 0;
  padding: 0;
  text-align: center;

  :deep(.app-nav__link) {
    padding: $space-4 $space-6;
    font-size: $font-size-xl;
    font-weight: $font-weight-medium;
    color: $color-text;
    text-decoration: none;
    border-radius: 8px;
    transition: color $menu-duration $ease-out,
      background-color $menu-duration $ease-out;

    &:hover {
      color: $color-primary;
      background: $color-primary-light;
      text-decoration: none;
    }

    &.app-nav__link--active {
      color: $color-primary;
      background: $color-primary-light;
    }
  }
}

/* Vue Transition: 250ms smooth open/close */
.mobile-nav-enter-active,
.mobile-nav-leave-active {
  transition: opacity $menu-duration $ease-out;

  .mobile-nav__backdrop {
    transition: opacity $menu-duration $ease-out;
  }

  .mobile-nav__content {
    transition: opacity $menu-duration $ease-out,
      transform $menu-duration $ease-out;
  }
}

.mobile-nav-enter-from,
.mobile-nav-leave-to {
  opacity: 0;

  .mobile-nav__backdrop {
    opacity: 0;
  }

  .mobile-nav__content {
    opacity: 0;
    transform: scale(0.98) translateY(-8px);
  }
}

.mobile-nav-enter-to,
.mobile-nav-leave-from {
  opacity: 1;

  .mobile-nav__backdrop {
    opacity: 1;
  }

  .mobile-nav__content {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
</style>
