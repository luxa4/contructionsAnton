<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
</script>

<template>
  <div class="default-layout">
    <AppHeader />
    <main id="main-content" class="default-layout__main" tabindex="-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;

.default-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.default-layout__main {
  flex: 1;
  @include container;
  padding-block: $space-8;

  @include tablet {
    padding-block: $space-10;
  }

  @include desktop {
    padding-block: $space-12;
  }
}
</style>
