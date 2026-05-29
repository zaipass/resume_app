# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build Commands

```bash
npm run build:weapp      # Production build → dist/
npm run dev:weapp        # Watch mode (Taro v3.6.23, webpack5)
npm run build:h5          # H5 build
npm run dev:h5            # H5 watch mode
```

Open `dist/` in WeChat DevTools to preview. The `cloud/` directory contains cloud functions to be deployed separately via WeChat IDE.

## Architecture

**Taro 3.6.23 mini program** (React 18 + TypeScript + Tailwind CSS) with WeChat Cloud Development backend.

### Frontend Layers

- **`src/types/`** — Shared interfaces: `Resume`, `BasicInfo`, `ResumeModule` (10 module types via `ModuleType` enum), `ResumeTemplate`, cloud call params/results. `MODULE_META` maps each module type to its display label.
- **`src/services/cloud.ts`** — Thin wrapper around `Taro.cloud.callFunction()`. Each cloud function has a typed helper (`saveResume`, `aiOptimize`, `generatePDF`, `processPhoto`, `listTemplates`).
- **`src/utils/storage.ts`** — Local draft persistence (`saveLocalDraft`/`getLocalDraft`/`clearLocalDraft`) using `Taro.setStorageSync`.
- **`src/components/`** — Shared UI: `NavBar`, `EmptyState`, `FormInput`, `ModuleCard`, `ModuleSelector` (bottom-sheet picker), `AIOptimizeButton`, `ResumeRenderer` (preview), and `ModuleEditor/` (10 editor components, one per module type).
- **`src/pages/`** — 6 pages: `index` (welcome), `templates` (select template), `editor` (core editor with module management), `preview` (render + PDF export), `photo` (ID photo tool), `mine` (resume list).

### Page Flow

`index` → `templates` → `editor` → `preview` → PDF download

`editor` auto-saves to local storage (2s debounce). Cloud save is explicit. The `editor` page uses a `EDITOR_MAP` dispatch table (`ModuleType` → editor component) to render each module's form.

### Cloud Functions (`cloud/`)

| Function | Purpose |
|----------|---------|
| `resumeCRUD` | Resume CRUD + `listTemplates`. `_openid`-scoped permission via `cloud.getWXContext()`. |
| `aiOptimize` | Calls GPT-4o-mini API for text polishing. Module-specific system prompts. API key in env var `AI_API_KEY`. |
| `generatePDF` | Reads resume + template from DB, builds PDF with pdfmake, uploads to cloud storage, updates resume status. |
| `processPhoto` | Downloads image, calls AI background removal API, resizes with sharp. API key in env var `PHOTO_API_KEY`. |

### Data Model

- **`resumes` collection** — `Resume` documents with `_openid`, `basicInfo`, `modules[]` (each has `type`, `order`, `title`, `fields`), `status` (draft/generated), `pdfFileId`.
- **`templates` collection** — `ResumeTemplate` documents with `config` (primaryColor, fontFamily, layout, spacing, fontSize).

### Key Constraints

- Tailwind `preflight: false` in `tailwind.config.js` — required for WeChat mini program compatibility.
- Design width 375px, px-to-rpx transform enabled.
- `taro-plugin-tailwind` is configured; the "config missing" warning at build time is non-blocking.
- Cloud functions must be deployed via WeChat DevTools (right-click → upload). Env vars set in cloud dev console.
- `cloud: true` in `app.config.ts` enables cloud dev SDK.
- `src/app.ts` initializes cloud with `env: 'your-env-id'` — replace with actual environment ID before deployment.
