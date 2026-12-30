# @manga/ui

Общая библиотека UI для Reader, Creator Studio и Admin.

## Добавление компонента

```
src/components/MyWidget/
  MyWidget.tsx
  MyWidget.module.scss   # @use "../../styles/variables" as *;
  MyWidget.stories.tsx
  index.ts
```

Экспорт из `src/index.ts`.

## Команды

```bash
pnpm dev              # Storybook на :6006
pnpm build            # проверка типов
pnpm build-storybook  # production-бандл в storybook-static/
```

## Стили

- **Модули** — изоляция классов, без конфликтов между приложениями.
- **Токены** — правьте `src/styles/_variables.scss` для цветов, отступов, радиусов.
- Глобальный baseline для Storybook: `src/styles/index.scss` (в preview). В приложениях при необходимости: `import "@manga/ui/styles"`.
