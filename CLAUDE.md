# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build Commands

```bash
npm run build:weapp      # Production build → dist/ (for WeChat)
npm run dev:weapp        # Watch mode (Taro v3.6.23, webpack5)
npm run build:h5         # Production H5 build (HTML5)
npm run dev:h5           # H5 watch mode
```

Open `dist/` in WeChat DevTools to preview. The `cloud/` directory contains cloud functions to be deployed separately via WeChat IDE (right-click → upload), not CLI.

**Setup:** Requires Node.js >=18 with nvm. The `prescript` runs `nvm use` automatically before each build/dev command. After `npm install`, the `postinstall` hook runs `weapp-tw patch` for Tailwind v4 compatibility. No test framework is currently configured.

### H5 Build

H5 builds use `src/index.html` as entry point. Production builds set `publicPath: './'` in `config/prod.ts`.

## Architecture

**Taro 3.6.23 mini program** (React 18 + TypeScript + Tailwind CSS v4) with WeChat Cloud Development backend.

### Page Flow

`index` (welcome) → `free` (browse templates) → `editor` (core editor) → `preview` (render + PDF export)

Tab navigation: `index` | `free` | `share` | `mine` — rendered by `TabBar` component.

`editor` auto-saves to local storage (2s debounce). Cloud save is explicit.

### Frontend Layers

- **`src/types/`** — Shared interfaces in `resume.ts` (Resume, BasicInfo, ResumeModule, ModuleType enum with 10 types, MODULE_META/COLORS/EMOJI maps), `template.ts` (ResumeTemplate, TemplateConfig with primaryColor/fontFamily/layout/spacing/fontSize), `cloud.ts` (CloudCallResult, typed params).
- **`src/data/templates.ts`** — 10 classic resume templates as local data source. Exports `LOCAL_TEMPLATES` and `getLocalTemplateById(id)`. Used as fallback when cloud DB is unavailable.
- **`src/services/cloud.ts`** — Thin wrapper around `Taro.cloud.callFunction()`. Each cloud function has a typed helper. Cloud-first, local-fallback for template queries.
- **`src/utils/storage.ts`** — Local draft persistence (`saveLocalDraft`/`getLocalDraft`/`clearLocalDraft`) using `Taro.setStorageSync`.
- **`src/components/`** — Shared UI: `NavBar`, `EmptyState`, `FormInput`, `ModuleCard`, `ModuleSelector` (bottom-sheet picker), `AIOptimizeButton`, `ResumeRenderer` (preview with template config), `TabBar` (bottom tab navigation with 4 tabs), and `ModuleEditor/` (10 editor components, one per ModuleType).
- **`src/pages/`** — 8 pages: `index` (welcome + entry), `free` (template gallery + TabBar), `share` (social sharing + TabBar), `mine` (resume list + TabBar), `templates` (original template select), `editor` (core module editor), `preview` (render + PDF export), `photo` (ID photo tool).
- **`docs/产品技术方案.md`** — Full product & technical spec in Chinese.

### ModuleEditor Dual Pattern

ModuleEditor components follow two patterns depending on `fields` shape:

- **Single-record** (`fields: Record<string, any>`): JobIntention, SelfEvaluation, Skills — one set of fields rendered directly.
- **Multi-record** (`fields: Array<Record<string, any>>`): Education, WorkExperience, Internship, CampusExperience, ProjectExperience, Awards, Hobbies — repeatable entries with add/remove controls, rendered as list items inside `bg-gray-50 rounded-xl` cards.

Both patterns receive `{ value, onChange }` props. Multi-record editors manage entry-level CRUD internally. The `editor` page uses an `EDITOR_MAP` dispatch table (ModuleType → editor component).

### Cloud Functions (`cloud/`)

Each cloud function has three files: `index.js` (handler), `package.json` (depends on `wx-server-sdk`), `config.json` (permissions).

| Function | Purpose |
|----------|---------|
| `resumeCRUD` | Resume CRUD (save/get/list/delete), template queries (listTemplates/getTemplate), `_openid`-scoped. |
| `aiOptimize` | Calls GPT-4o-mini via `cloud.openapi.cloudbase.request()` for text polishing. API key in env var `AI_API_KEY`. |
| `generatePDF` | Reads resume + template from DB, builds PDF with pdfmake, uploads to cloud storage. |
| `processPhoto` | Downloads image, calls AI background removal API, resizes with sharp. API key in env var `PHOTO_API_KEY`. |
| `seedTemplates` | Idempotent seeder that inserts 10 templates into `templates` collection (matches `LOCAL_TEMPLATES`). |

### Data Model

- **`resumes` collection** — Resume documents with `_openid`, `basicInfo`, `modules[]` (type/order/title/fields), `status` (draft/generated), `pdfFileId`.
- **`templates` collection** — ResumeTemplate documents with `config` (primaryColor, fontFamily, layout, spacing, fontSize). Seeded by `seedTemplates` cloud function.

### Path Aliases

`@/*` maps to `./src/*` (configured in `tsconfig.json` paths). Module declarations for `*.scss`, `*.sass`, `*.css` in `src/global.d.ts`.

## Design System

### Tailwind Custom Theme

Multi-color pastel palette defined in `src/tailwind.css` via `@theme` blocks (Tailwind v4 CSS-first config):

| Palette | 50 (icon bg) | 200 (border) | 400 (icon) | 500 (solid btn) | Module types |
|---------|-------------|-------------|-----------|----------------|--------------|
| `purple` | `#EDE7F6` | `#B39DDB` | `#7E57C2` | `#673AB7` | 教育经历, 在校经历 |
| `blue` | `#E3F2FD` | `#90CAF9` | `#42A5F5` | `#2196F3` | 实习经历, 工作经历 |
| `green` | `#E8F5E9` | `#A5D6A7` | `#66BB6A` | `#4CAF50` | 技能特长 |
| `orange` | `#FFF3E0` | `#FFCC80` | `#FFA726` | `#FF9800` | 奖项证书 |
| `pink` | `#FCE4EC` | `#F48FB1` | `#EC407A` | `#E91E63` | 兴趣爱好, 自我评价 |
| `teal` | `#E0F2F1` | `#80CBC4` | `#26A69A` | `#009688` | 求职意向, 项目经历 |
| `coral` (brand) | `#FFF0ED` | `#FFB3A3` | `#FF6B4A` | `#FF6B4A` | TabBar active state, buttons |

### Styling Conventions

- **No gradients in mini program builds.** Exception: the `share` page uses a gradient in its share card preview (H5-only decorative element). Buttons use solid colors — primary actions use `bg-coral-500 text-white rounded-full` with a neutral inline `box-shadow`.
- **Buttons use `<View onClick>`** instead of Taro's `<Button>` (which has built-in styles that override custom backgrounds).
- **Global page background** is solid warm beige `#F5F3EF` set in `src/app.scss`.
- **`src/app.scss`** houses WXSS-compatible CSS custom properties (scoped to `page` instead of `*`/`::after`/`::before` which WXSS doesn't support) and utility classes like `bg-overlay-black` and `w-template-card`.
- **ModuleEditor components** (10 editors): text inputs use `border-b border-gray-100`, textareas use `p-3 bg-gray-50 rounded-xl`, add-entry buttons use `border-dashed border-gray-300 rounded-2xl`.
- **ModuleSelector** renders a 3-column icon grid (bottom sheet) with colored circles and emojis. Colors resolved via static `COLOR_CLASSES` map (no dynamic Tailwind class names).
- **TabBar** uses `Taro.redirectTo` for tab switching (not `switchTab`), so tabs can load unique data. Renders 4 tabs: 首页/免费/分享/我的. Bottom safe-area aware.
- **Template thumbnails** use hex color codes (e.g. `#2563EB`) stored in the `thumbnail` field. The templates page renders a solid color block when the field is a hex string, or an `<Image>` when it's a URL.
- **ResumeRenderer** applies template config via inline `style={{}}` — dynamic Tailwind classes aren't supported. Header background uses `primaryColor`, module titles get `borderBottom` in `primaryColor`, layout supports `single-column` and `two-column` (left 35% for Skills+SelfEvaluation, right 65%).

### Taro Build Config

`config/dev.ts` and `config/prod.ts` provide per-environment overrides. `config/index.ts` wires `weapp-tailwindcss` and the px-to-rpx transform.

### Key Constraints

- Tailwind v4 `preflight` disabled — no universal selector reset. Config is CSS-first: design tokens in `src/tailwind.css`, `postcss.config.js` loads `@tailwindcss/postcss`.
- Design width 375px, px-to-rpx transform via `weapp-tailwindcss` plugin's `rem2rpx: true`.
- Tailwind v4 class naming: `gray-*` colors available. No `_` separator — standard `:` variants (e.g. `hover:bg-gray-100`) transformed to WXSS by `weapp-tailwindcss`.
- Cloud functions: deploy via WeChat DevTools (right-click → upload). Env vars set in cloud dev console, not in code.
- `cloud: true` in `src/app.config.ts` enables cloud dev SDK. `src/app.ts` initializes cloud with `env: 'your-env-id'` — replace before deployment.
- `project.config.json` maps `dist/` as `miniprogramRoot` and `cloud/` as `cloudfunctionRoot`. Open `dist/` in WeChat DevTools, not the project root.
