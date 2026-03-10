<script setup lang="ts">
/**
 * Construction-themed logo: house/building icon + wordmark.
 * SVG uses currentColor so it inherits navbar color and blue on hover.
 */
</script>

<template>
  <span class="app-logo" aria-hidden="true">
    <svg
      class="app-logo__icon"
      viewBox="0 0 40 40"
      width="40"
      height="40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <!-- Roof -->
      <path
        class="app-logo__roof"
        d="M20 6L6 20h4l6-6 6 6h4L20 6z"
        fill="currentColor"
      />
      <!-- House body -->
      <path
        class="app-logo__body"
        d="M14 20v14h4V26h4v8h4V20H14z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
    <span class="app-logo__text">Constructions Anton</span>
  </span>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.app-logo {
  display: inline-flex;
  align-items: center;
  gap: $space-2;
  color: inherit;
}

.app-logo__icon {
  flex-shrink: 0;
  color: $color-primary;
  transition: color $transition-fast;
}

.app-logo__text {
  font-weight: $font-weight-bold;
  font-size: $font-size-base;
  line-height: 1.2;
  color: inherit;
  letter-spacing: -0.02em;

  @media (min-width: 480px) {
    font-size: $font-size-lg;
  }
}

/* Parent hover: logo text inherits, icon stays accent or brightens */
a:hover .app-logo__icon {
  color: $color-primary-hover;
}
</style>
