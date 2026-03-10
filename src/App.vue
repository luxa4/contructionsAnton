<script setup lang="ts">
</script>

<template>
  <div class="app">
    <a href="#main-content" class="skip-link">Перейти к основному содержимому</a>
    <RouterView v-slot="{ Component }">
      <Suspense>
        <component :is="Component" />
        <template #fallback>
          <div class="app-loading" role="status" aria-live="polite">
            Загрузка…
          </div>
        </template>
      </Suspense>
    </RouterView>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.app-loading {
  padding: $space-12;
  text-align: center;
  color: $color-text-muted;
}
</style>
