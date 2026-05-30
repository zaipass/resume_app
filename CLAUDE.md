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

- **`src/types/`** — Shared interfaces: `Resume`, `BasicInfo`, `ResumeModule` (10 module types via `ModuleType` enum), `ResumeTemplate`, cloud call params/results. `MODULE_META` maps each module type to its display label. `MODULE_COLORS` assigns each module type to an accent color; `MODULE_EMOJI` maps each to an emoji for the icon grid picker.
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

### Path Aliases

`@/*` maps to `./src/*` (configured in `tsconfig.json` paths).

### Tailwind Custom Theme

The design system uses a multi-color pastel palette defined in `src/tailwind.css` via `@theme` blocks (Tailwind v4 CSS-first config):

| Palette | 50 (icon bg) | 200 (border) | 400 (icon) | 500 (solid btn) | Module types |
|---------|-------------|-------------|-----------|----------------|--------------|
| `purple` | `#EDE7F6` | `#B39DDB` | `#7E57C2` | `#673AB7` | 教育经历, 在校经历 |
| `blue` | `#E3F2FD` | `#90CAF9` | `#42A5F5` | `#2196F3` | 实习经历, 工作经历 |
| `green` | `#E8F5E9` | `#A5D6A7` | `#66BB6A` | `#4CAF50` | 技能特长 |
| `orange` | `#FFF3E0` | `#FFCC80` | `#FFA726` | `#FF9800` | 奖项证书 |
| `pink` | `#FCE4EC` | `#F48FB1` | `#EC407A` | `#E91E63` | 兴趣爱好, 自我评价 |
| `teal` | `#E0F2F1` | `#80CBC4` | `#26A69A` | `#009688` | 求职意向, 项目经历 |
| `warm` | `#F5F3EF` (页面背景) | — | — | — | — |

- **Border radius:** `lg: 10px, xl: 14px, 2xl: 18px, 3xl: 24px`
- **Shadows:** All neutral gray (no color tint). `card: 0 2px 8px rgba(0,0,0,0.06)`, `card-lg: 0 4px 16px rgba(0,0,0,0.08)`.
- **Module color mapping** is defined in `src/types/resume.ts` as `MODULE_COLORS` — used by `ModuleSelector` to render icon circles and resolved via the static `COLOR_CLASSES` map.
- **Tailwind v4 class naming:** `gray-*` colors are still available (Tailwind v4 includes them). No `_` separator is used — standard `:` variants like `hover:bg-gray-100` are transformed to WXSS-compatible output by `weapp-tailwindcss`. `shadow-sm` maps to the project's custom `--shadow-xs` etc. as defined in `@theme` in `src/tailwind.css`.

### Styling Conventions

- **No gradients.** WeChat mini programs don't support `backdrop-blur` or `bg-gradient-*`. Buttons use solid colors — primary actions use `bg-gray-800 text-white rounded-full` with a neutral inline `box-shadow`.
- **Buttons use `<View onClick>`** instead of `<Button>`. Taro's `<Button>` has built-in styles that override custom backgrounds.
- **Global page background** is the solid warm beige `#F5F3EF` set in `src/app.scss`.
- **ModuleEditor components** (10 editors in `src/components/ModuleEditor/`) follow a consistent pattern: text inputs use `border-b border-gray-100`, textareas use `p-3 bg-gray-50 rounded-xl`, add-entry buttons use `border-dashed border-gray-300 rounded-2xl`.
- **ModuleSelector** renders a 3-column icon grid (bottom sheet). Each module shows a colored circle (`bg-{color}-50 w-14 h-14 rounded-full`) with an emoji and label. Colors are resolved via the static `COLOR_CLASSES` map (Tailwind doesn't support dynamic class names).

### Key Constraints

- Tailwind v4 `preflight` disabled via `--tw-border-style:solid` and initial values in the generated CSS — no universal selector reset required for WeChat mini program compatibility.
- Tailwind v4 config is CSS-first: design tokens are in `src/tailwind.css` (`@theme` blocks), `postcss.config.js` loads `@tailwindcss/postcss`, and `config/index.ts` uses `UnifiedWebpackPluginV5` from `weapp-tailwindcss/webpack` with `cssEntries` pointing to `src/tailwind.css`.
- Design width 375px, px-to-rpx transform enabled via `weapp-tailwindcss` plugin's `rem2rpx: true`.
- Cloud functions must be deployed via WeChat DevTools (right-click → upload). Env vars set in cloud dev console.
- `cloud: true` in `app.config.ts` enables cloud dev SDK.
- `src/app.ts` initializes cloud with `env: 'your-env-id'` — replace with actual environment ID before deployment.
- `project.config.json` maps `dist/` as `miniprogramRoot` and `cloud/` as `cloudfunctionRoot`. Open `dist/` in WeChat DevTools, not the project root.
