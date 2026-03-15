# Frontend context

This document describes the current state of the frontend app in `frontend/`.

## Stack and tooling

- Framework: Next.js 16 (App Router) with React 19 and TypeScript.
- Styling: Tailwind CSS v4 + CSS variables in `src/app/globals.css`.
- Drag and drop: `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`.
- Unit tests: Vitest + Testing Library + JSDOM.
- E2E tests: Playwright.

## Current app behavior

- Landing route `/` is login-gated. Unauthenticated users see sign-in first.
- After login, board state is fetched from backend `GET /api/board`.
- Board mutations are persisted to backend with `PUT /api/board`.
- User can:
  - Sign in with MVP credentials (`user` / `password`).
  - Log out and return to sign-in view.
  - Rename fixed columns.
  - Add cards to a column.
  - Remove cards.
  - Drag cards within and across columns.
- There is no AI sidebar yet.

## Key files

- `src/app/layout.tsx`
  - Global layout, metadata, and font configuration.
- `src/app/page.tsx`
  - Home route entry point; checks auth session, loads board data, and persists board updates.
- `src/app/globals.css`
  - Global styles and design tokens.
- `src/components/KanbanBoard.tsx`
  - Controlled Kanban UI component.
  - Handles drag start/end and emits board mutations through `onBoardChange`.
- `src/components/KanbanColumn.tsx`
  - Column UI, editable title, droppable area, card list, add-card form.
- `src/components/KanbanCard.tsx`
  - Sortable card item and delete action.
- `src/components/NewCardForm.tsx`
  - Expand/collapse add-card form and submit/cancel flow.
- `src/components/KanbanCardPreview.tsx`
  - Drag overlay card preview.
- `src/lib/kanban.ts`
  - Shared types (`Card`, `Column`, `BoardData`), initial data, `moveCard()`, `createId()`.

## Data model (frontend)

- `BoardData`
  - `columns: Column[]` where each `Column` has ordered `cardIds`.
  - `cards: Record<string, Card>` as an id-indexed dictionary.
- Column order is represented by array order in `columns`.
- Card order in a column is represented by `column.cardIds` order.

## Existing tests

- `src/lib/kanban.test.ts`
  - Validates `moveCard()` for:
    - reordering in same column,
    - moving to another column,
    - dropping at column end.
- `src/components/KanbanBoard.test.tsx`
  - Verifies:
    - board renders five columns,
    - column rename,
    - add/remove card flow.
- `src/app/page.test.tsx`
  - Verifies:
    - unauthenticated session shows sign-in,
    - successful login triggers board loading flow.
- `tests/kanban.spec.ts`
  - E2E checks:
    - login shown before board,
    - board loads after login,
    - card add flow,
    - drag card between columns,
    - logout flow.

## Constraints to preserve in upcoming integration

- Keep current UX and interaction model intact while adding backend persistence.
- Preserve existing `data-testid` conventions used by tests.
- Keep styles aligned to design tokens already used in `globals.css`.
- Prefer minimal, incremental refactors over broad rewrites.

## Near-term integration expectations

- Add AI sidebar and structured update handling in later phase.
