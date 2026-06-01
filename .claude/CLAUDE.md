# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:

- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:

- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:

- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:

- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:

```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

## Build Commands

```bash
npm run build:weapp      # Production build → dist/
npm run dev:weapp        # Watch mode
```

Open the **project root** (`resume_app/`) in WeChat DevTools — `project.config.json` sets `miniprogramRoot: "dist/"`.

## Architecture

**Taro 3.6.23 mini program** (React 18 + TypeScript + Tailwind CSS v4) with local storage backend.

### Page Flow

`index` (welcome) → `free` (browse templates) → `editor` (core editor) → `preview` (render + PDF export)

Tab navigation: `index` | `free` | `share` | `mine` — rendered by `TabBar` component.

`editor` auto-saves to local storage (2s debounce).

### Frontend Layers

- **`src/types/`** — Shared interfaces in `resume.ts` (Resume, BasicInfo, ResumeModule, ModuleType enum with 10 types, MODULE_META/COLORS/EMOJI maps), `template.ts` (ResumeTemplate, TemplateConfig with primaryColor/fontFamily/layout/spacing/fontSize), `cloud.ts` (CloudCallResult, typed params).
- **`src/data/templates.ts`** — 10 classic resume templates. Exports `LOCAL_TEMPLATES` and `getLocalTemplateById(id)`.
- **`src/services/cloud.ts`** — Local service facade for resume CRUD, AI optimization, PDF generation, photo processing, and template queries. All implementations are local (storage, canvas, local data).
- **`src/utils/storage.ts`** — Local draft persistence (`saveLocalDraft`/`getLocalDraft`/`clearLocalDraft`) using `Taro.setStorageSync`.
- **`src/components/`** — Shared UI: `NavBar`, `EmptyState`, `FormInput`, `ModuleCard`, `ModuleSelector` (bottom-sheet picker), `AIOptimizeButton`, `ResumeRenderer` (preview with template config), `TabBar` (bottom tab navigation with 4 tabs), and `ModuleEditor/` (10 editor components, one per ModuleType).
- **`src/pages/`** — 8 pages: `index` (welcome + entry), `free` (template gallery + TabBar), `share` (social sharing + TabBar), `mine` (resume list + TabBar), `templates` (original template select), `editor` (core module editor), `preview` (render + PDF export), `photo` (ID photo tool).
- **`docs/产品技术方案.md`** — Full product & technical spec in Chinese.

### Local Services (`src/services/local/`)

- **`resumeStore.ts`** — Resume CRUD using Taro Storage (`local_resumes` key). Save/get/list/delete with JSON serialization.
- **`functions.ts`** — Local implementations: AI optimize (returns unsupported message), PDF generate (returns unsupported message), photo process (Canvas-based resize + background color overlay).

### Data Model

- **`Resume`** — `_id`, `basicInfo`, `modules[]` (type/order/title/fields), `status`, `templateId`, `pdfFileId`, `createdAt`, `updatedAt`. Stored locally via Taro Storage.
- **`ResumeTemplate`** — `config` (primaryColor, fontFamily, layout, spacing, fontSize). Data from `src/data/templates.ts`.

### Path Aliases

`@/*` maps to `./src/*` (configured in `tsconfig.json` paths). Module declarations for `*.scss`, `*.sass`, `*.css` in `src/global.d.ts`.

## Design System

### Styling Conventions

- **No gradients in mini program builds.** Buttons use solid colors — primary actions use `bg-coral-500 text-white rounded-full` with a neutral inline `box-shadow`.
- **Buttons use `<View onClick>`** instead of Taro's `<Button>` (which has built-in styles that override custom backgrounds).
- **Global page background** is solid warm beige `#F5F3EF` set in `src/app.scss`.
- **`src/app.scss`** houses WXSS-compatible CSS custom properties (scoped to `page` instead of `*`/`::after`/`::before` which WXSS doesn't support) and utility classes like `bg-overlay-black` and `w-template-card`.
- **ModuleEditor components** (10 editors): text inputs use `border-b border-gray-100`, textareas use `p-3 bg-gray-50 rounded-xl`, add-entry buttons use `border-dashed border-gray-300 rounded-2xl`.
- **ModuleSelector** renders a 3-column icon grid (bottom sheet) with colored circles and emojis. Colors resolved via static `COLOR_CLASSES` map (no dynamic Tailwind class names).
- **TabBar** uses `Taro.redirectTo` for tab switching (not `switchTab`), so tabs can load unique data. Renders 4 tabs: 首页/免费/分享/我的. Bottom safe-area aware.
- **Template thumbnails** use hex color codes (e.g. `#2563EB`) stored in the `thumbnail` field. The templates page renders a solid color block when the field is a hex string, or an `<Image>` when it's a URL.
- **ResumeRenderer** applies template config via inline `style={{}}` — dynamic Tailwind classes aren't supported. Header background uses `primaryColor`, module titles get `borderBottom` in `primaryColor`, layout supports `single-column` and `two-column` (left 35% for Skills+SelfEvaluation, right 65%).

## References

- PRD.md: the product design when you want to know what to build.
