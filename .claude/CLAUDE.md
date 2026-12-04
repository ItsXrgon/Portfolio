# Portfolio

Next.js static-export "desktop OS" portfolio. Each project is an app that opens in a window.

## Checks

- `bun run check` (knip, eslint, typecheck, tests) runs in the pre-commit hook. Never skip it.
- Typecheck uses TS7 (`@typescript/native`); `typescript@6` stays only for tooling APIs.
- Keep comments minimal and direct.

App-specific rules live in `.claude/rules/apps.md`.
