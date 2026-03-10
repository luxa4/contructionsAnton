<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = withDefaults(
  defineProps<{
    tag?: 'button' | 'a'
    type?: 'button' | 'submit'
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
    loading?: boolean
    to?: string
    href?: string
  }>(),
  { tag: 'button', type: 'button', variant: 'primary', size: 'md', disabled: false, loading: false }
)

const isRouterLink = computed(() => !!props.to)
const componentTag = computed(() => {
  if (props.to) return RouterLink
  return props.tag === 'a' ? 'a' : 'button'
})
</script>

<template>
  <component
    :is="componentTag"
    :type="componentTag === 'button' ? type : undefined"
    :disabled="disabled || loading"
    :to="to"
    :href="href"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`]"
    :aria-busy="loading"
    :aria-disabled="disabled || loading"
  >
    <span v-if="loading" class="btn__spinner" aria-hidden="true" />
    <span class="btn__text">
      <slot />
    </span>
  </component>
</template>

<style lang="scss" scoped>
@use 'sass:color';
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: $space-2;
  font-weight: $font-weight-medium;
  border-radius: 6px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: background $transition-fast, color $transition-fast, border-color $transition-fast,
    transform $transition-fast;
  text-decoration: none;

  &:disabled,
  &[aria-disabled='true'] {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @include focus-ring-visible;
}

.btn--sm {
  padding: $space-2 $space-3;
  font-size: $font-size-sm;
}

.btn--md {
  padding: $space-2 $space-4;
  font-size: $font-size-base;
}

.btn--lg {
  padding: $space-3 $space-6;
  font-size: $font-size-lg;
}

.btn--primary {
  background: $color-primary;
  color: $color-text-inverse;
  border-color: $color-primary;

  &:hover:not(:disabled):not([aria-disabled='true']) {
    background: $color-primary-hover;
    border-color: $color-primary-hover;
  }
}

.btn--secondary {
  background: $color-background-alt;
  color: $color-text;
  border-color: $color-border;

  &:hover:not(:disabled):not([aria-disabled='true']) {
    background: color.adjust($color-background-alt, $lightness: -3%);
  }
}

.btn--outline {
  background: transparent;
  color: $color-primary;
  border-color: $color-primary;

  &:hover:not(:disabled):not([aria-disabled='true']) {
    background: $color-primary-light;
  }
}

.btn--ghost {
  background: transparent;
  color: $color-text;

  &:hover:not(:disabled):not([aria-disabled='true']) {
    background: $color-background-alt;
  }
}

.btn__spinner {
  width: 1em;
  height: 1em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: btn-spin 0.6s linear infinite;
}

@keyframes btn-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
