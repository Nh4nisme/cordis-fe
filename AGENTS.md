# Cordis Frontend (`cordis-fe`) — Workspace Rules

This monorepo (`pnpm` workspace) separates the **Web** app (`apps/web`), **Mobile** app (`apps/mobile`), and **Shared** business logic (`packages/shared`).

## Architecture & Separation Principle

- `apps/web/`: React + Vite + TypeScript web application.
- `apps/mobile/`: Expo (React Native) mobile application (also governed by `apps/mobile/AGENTS.md`).
- `packages/shared/` (`@cordis/shared`): Shared TypeScript types, API clients, and pure business logic **only** — never place UI components or platform-specific code here.
- Web and Mobile codebases must remain strictly isolated. Only share pure business logic, types, and API calls via `packages/shared/`.

---

## Platform Scope Directives (`@mobile` and `@web`)

### When `@mobile` is specified
- **Allowed workspace**: Read, search, create, edit, and delete files **only** within `apps/mobile/`. Follow all rules in `apps/mobile/AGENTS.md`.
- **Forbidden**: Do **not** read, search, or modify anything in `apps/web/`.
- **Shared package (`packages/shared/`)**: You may **read** `packages/shared/` to understand or consume shared types, APIs, and business logic. You **must ask the user for confirmation before modifying** any file in `packages/shared/`.
- **Root files** (`package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, etc.): Read only when necessary for context; **ask the user for confirmation before modifying** any root file.
- **Terminal commands**: Only run commands scoped to mobile (e.g. inside `apps/mobile/`, `pnpm --filter mobile ...`, or `npx @expo/agent-cli ...`).

### When `@web` is specified
- **Allowed workspace**: Read, search, create, edit, and delete files **only** within `apps/web/`.
- **Forbidden**: Do **not** read, search, or modify anything in `apps/mobile/`.
- **Shared package (`packages/shared/`)**: You may **read** `packages/shared/` to understand or consume shared types, APIs, and business logic. You **must ask the user for confirmation before modifying** any file in `packages/shared/`.
- **Root files** (`package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, etc.): Read only when necessary for context; **ask the user for confirmation before modifying** any root file.
- **Terminal commands**: Only run commands scoped to web (e.g. inside `apps/web/`, `pnpm --filter web ...`, or `pnpm build:web`).

### When neither `@mobile` nor `@web` is specified
- If the target platform is ambiguous or unspecified, **ask the user** to clarify the scope (`@mobile`, `@web`, `packages/shared`, or both) before reading or editing code.
- If the request clearly targets shared business logic (`packages/shared/`) or explicitly asks to work on both platforms, proceed while keeping `apps/web/` and `apps/mobile/` UI and platform code strictly separated.
