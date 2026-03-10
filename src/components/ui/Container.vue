<script setup lang="ts">
withDefaults(
  defineProps<{
    tag?: string
    size?: 'sm' | 'md' | 'lg'
  }>(),
  { tag: 'div', size: 'md' }
)
</script>

<template>
  <component
    :is="tag"
    class="container"
    :class="[size && `container--${size}`]"
  >
    <slot />
  </component>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;

.container {
  @include container;
}

.container--sm {
  max-width: $container-md;
}

.container--lg {
  max-width: $container-2xl;
}
</style>
