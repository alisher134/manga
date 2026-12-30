# @manga/ui

Общая библиотека UI для Reader, Creator Studio и Admin.

Структура FSD: только слой `shared` (`src/shared/styles`, `src/shared/ui/...`).

## Добавление компонента

```
src/shared/ui/my-widget/
  MyWidget.tsx
  MyWidget.module.scss
  MyWidget.stories.tsx
  index.ts
```

Экспорт из `src/index.ts`.

## Команды

```bash
pnpm dev              # Storybook на :6006
pnpm typecheck
pnpm test
pnpm steiger
pnpm build-storybook  # production-бандл в storybook-static/
```

## Стили

- **Модули** — изоляция классов, без конфликтов между приложениями.
- **Токены** — `src/shared/styles/_variables.scss`.
- **Mixins** — `src/shared/styles/_mixins.scss`:
  - layout: `flex`, `flex-center`, `flex-between`, …;
  - типографика: `font-sans`, `type-control`, `type-control-size(sm|md|lg)`, `type-eyebrow`, `type-title`, `type-lead`.
    В приложениях: `@use "@manga/ui/styles/mixins" as *;`.
- Baseline в Storybook: `src/shared/styles/index.scss`. В приложениях: `import "@manga/ui/styles"`.
