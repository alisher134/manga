# Manga — monorepo

Три frontend-приложения и общие пакеты (Go-бэкенд планируется в `backend/`).

| Приложение         | Пакет                   | Стек                      | Dev URL               |
| ------------------ | ----------------------- | ------------------------- | --------------------- |
| **Reader**         | `@manga/reader`         | Next.js + SCSS + `@manga/ui` | http://localhost:3000 |
| **Creator Studio** | `@manga/creator-studio` | React + Vite + TypeScript | http://localhost:5173 |
| **Admin**          | `@manga/admin`          | React + Vite + TypeScript | http://localhost:5174 |

Стилизация: **SCSS modules** и токены из `@manga/ui` (единый визуальный слой).

## Требования

- Node.js ≥ 20 (см. `engines` в корневом `package.json`)
- [pnpm](https://pnpm.io/) 9.15+

Версии зависимостей — через **pnpm catalog** в `pnpm-workspace.yaml`.

## Установка

```bash
pnpm install
```

## Разработка

```bash
pnpm dev
pnpm dev:reader
pnpm dev:creator
pnpm dev:admin
pnpm dev:storybook   # http://localhost:6006
```

## Проверки и сборка

```bash
pnpm check           # typecheck + lint + format:check + build (локально / pre-push)
pnpm typecheck
pnpm lint
pnpm format
pnpm format:check
pnpm build
pnpm build-storybook
```

## Линт и форматирование

- **oxlint** / **oxfmt** — конфиги в `packages/oxlint-config`, `packages/oxfmt-config`
- **lefthook** — pre-commit (oxfmt + oxlint), **commit-msg** ([commitlint](https://commitlint.js.org/)), pre-push (`pnpm check`)

Формат коммитов — [Conventional Commits](https://www.conventionalcommits.org/):

```text
feat(reader): страница каталога
fix(ui): контраст кнопки
chore(deps): обновить turbo
```

Scope (обязателен): `reader`, `creator-studio`, `admin`, `ui`, `deps`, `repo`, `config`, `backend`.

## UI и Storybook

`@manga/ui` — компоненты, SCSS modules, Storybook (`*.stories.tsx` рядом с кодом).

## Структура

```
apps/
  reader/
  creator-studio/
  admin/
packages/
  typescript-config/
  oxlint-config/
  oxfmt-config/
  commitlint-config/
  ui/
backend/              # (план) Go
```

Оркестрация: [Turborepo](https://turbo.build/) + [pnpm workspaces](https://pnpm.io/workspaces).