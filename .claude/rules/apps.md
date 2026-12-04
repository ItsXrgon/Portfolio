---
paths:
    - "src/app/_components/Apps/**"
    - "src/app/_components/Desktop/Windows/Content/**"
---

# Apps

## App folder structure

Every app lives in `src/app/_components/Apps/<AppName>/` (PascalCase) and follows this layout. Create a subfolder only when the app needs it.

```
<AppName>/
  index.tsx        default export: the app's root component (loaded by Content.tsx)
  index.css        app-scoped styles and theme (optional)
  types.ts         types shared inside the app (optional)
  components/      React components used only by this app (PascalCase.tsx)
  services/        pure logic, no React (camelCase.ts); tests in services/__tests__/
  hooks/           React hooks (useX.ts)
  data/            static content, copy, constants
  store/           app-local state, if needed
```

Rules:

- Only `index.tsx`, `index.css` and `types.ts` may sit at the top level of an app folder.
- Folder names are lowercase; component files are PascalCase, everything else camelCase.
- Larger apps may group components by area: `components/<Area>/...`.
- Apps don't import from other apps. Put shared UI in `src/components/`.
- `Content.tsx` imports the folder: `import("@/app/_components/Apps/<AppName>")`.
- Each app has its own theme that fits its project. Keep text contrast at or above 4.5:1.
- Give each app a title bar colour in `src/app/_components/Desktop/Windows/windowThemes.ts` (keyed by app id) that matches its theme; set `light` so the title text contrasts.

## App accessibility

- Real heading order: one `h1` per app, then `h2`, then `h3` (use `Label as="h1"` and so on).
- Decorative icons and emoji get `aria-hidden="true"`; decorative images get `alt=""`.
- External links: `target="_blank" rel="noopener noreferrer"` plus `<span className="sr-only"> (opens in a new tab)</span>`.
- Every form field has a label or `aria-label`.
- Layouts must work at 375px wide: stack images above text on small screens and use responsive padding (`p-4 @lg:p-14`, container queries on the window, not viewport `sm:`).
