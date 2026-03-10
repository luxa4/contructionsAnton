# Constructions Anton

Production-ready Vue 3 SPA: строительство и ремонт под ключ. Feature-based архитектура, SEO, a11y, адаптивная вёрстка.

## Стек

- **Vue 3** (Composition API), **TypeScript**, **Vite**
- **Vue Router** (lazy-loaded маршруты), **Pinia**
- **VueUse**, **SCSS** (variables, mixins, typography)

## Структура проекта

```
src/
  assets/
  components/
    ui/           # AppButton, Container, AppLogo
    layout/       # AppHeader, AppFooter
    navigation/   # AppNav, MobileNav
    forms/        # (форма обратной связи в features/contact)
  features/
    auth/         # заглушка
    blog/         # BlogPostPage
    search/       # заглушка
    contact/      # ContactForm
  composables/    # useFetch, useSEO, useBreakpoints, useAccessibility, useScroll, useFormValidation
  pages/          # HomePage, ServicesPage, BlogPage, AboutPage, ContactPage, NotFoundPage
  router/         # index.ts (SEO-friendly routes, code splitting)
  store/          # useAppStore (nav, contact form state)
  layouts/        # DefaultLayout
  styles/         # variables.scss, mixins.scss, typography.scss, global.scss
  utils/
  types/
  App.vue
  main.ts
```

## Разделы сайта

- **Главная** — hero, блок «Почему мы»
- **Услуги** — список услуг
- **Блог** — список статей, страница статьи по `slug`
- **О нас** — принципы, CTA
- **Контакты** — форма обратной связи, реквизиты
- **404** — страница не найдена

## SEO и доступность

- Динамические meta (title, description, robots), Open Graph, Twitter Cards через `useSEO()`
- Семантическая разметка (header, nav, main, section, article, footer)
- Skip-to-content, ARIA (aria-label, aria-expanded, aria-invalid и др.), контраст и фокус
- Адаптивная навигация (desktop + мобильное меню)

## Запуск

```sh
npm install
npm run dev
```

Сборка:

```sh
npm run build
npm run type-check
```

## Рекомендации по IDE

[VS Code](https://code.visualstudio.com/) + [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (Volar, без Vetur).
