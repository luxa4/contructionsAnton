<script setup lang="ts">
const navItems = [
  { path: '/', label: 'Главная' },
  { path: '/services', label: 'Услуги' },
  { path: '/blog', label: 'Блог' },
  { path: '/about', label: 'О нас' },
  { path: '/contact', label: 'Контакты' },
]
</script>

<template>
  <ul class="app-nav" role="list">
    <li v-for="item in navItems" :key="item.path" class="app-nav__item">
      <RouterLink
        :to="item.path"
        class="app-nav__link"
        active-class="app-nav__link--active"
        :aria-current="($route.path === item.path || ($route.path !== '/' && item.path !== '/' && $route.path.startsWith(item.path))) ? 'page' : undefined"
      >
        {{ item.label }}
      </RouterLink>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;
@use '@/styles/mixins' as *;

.app-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: $space-2 $space-6;
  list-style: none;
  margin: 0;
  padding: 0;
}

.app-nav__item {
  margin: 0;
}

.app-nav__link {
  display: block;
  padding: $space-2 $space-1;
  color: $color-text;
  font-weight: $font-weight-medium;
  text-decoration: none;
  border-radius: 4px;
  transition: color $transition-fast, background $transition-fast;

  &:hover {
    color: $color-primary;
    text-decoration: none;
  }

  &.app-nav__link--active {
    color: $color-primary;
  }

  @include focus-ring-visible;
}
</style>
