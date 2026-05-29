# Warm Coral UI Redesign

**Date:** 2026-05-29
**Scope:** 纯样式翻新 + 组件交互细节优化（不改变布局结构、组件接口、业务逻辑）
**Theme:** 暖橙多彩风，年轻活力

---

## Design System

### Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `primary` | #FF6B6B (coral) | 主按钮、强调文本、选中态 |
| `primary-gradient` | #FF6B6B → #FF8E53 | 渐变按钮、hero 背景 |
| `bg-warm` | #FFF5F5 → #FFF8F0 | 全局页面背景 |
| `card` | #FFFFFF | 卡片背景 |
| `ai-purple` | #A855F7 → #C084FC | AI 优化按钮渐变 |
| `text-primary` | #1F2937 | 主文字 |
| `text-secondary` | #9CA3AF | 辅助文字 |
| `danger` | #F87171 | 删除操作 |

### Border Radius

| Size | Value | Usage |
|------|-------|-------|
| `sm` | 8px | 输入框、小标签 |
| `md` | 12px | 卡片 |
| `lg` | 16px | 大卡片、弹窗 |
| `full` | 9999px | 按钮、胶囊标签 |

### Shadow

| Name | Value | Usage |
|------|-------|-------|
| `card` | `0 2px 12px rgba(255,107,107,0.08)` | 默认卡片 |
| `card-hover` | `0 4px 20px rgba(255,107,107,0.12)` | 选中/悬浮卡片 |
| `button` | `0 4px 12px rgba(255,107,107,0.3)` | 渐变按钮 |

### Typography (小程序系统字体，通过 Tailwind 类名使用)

- 标题大号：`text-lg font-semibold`
- 标题中号：`text-base font-medium`
- 正文：`text-sm`
- 辅助文字：`text-xs`

---

## Component Changes

### 1. Tailwind Config

Extend theme with custom colors, gradient backgrounds (via CSS background-image), and enhanced spacing defaults. Disable preflight stays for WeChat compatibility.

### 2. `app.scss`

Add global page background: linear gradient from warm pink to warm peach.

### 3. NavBar

- Background: white + soft shadow (`shadow-md`)
- Back arrow: coral color
- Title: bolder weight, larger
- Right action: coral text

### 4. Index Page (Welcome)

- Hero area: coral gradient background (`#FF6B6B → #FF8E53`), rounded bottom corners (24px)
- CTA button: white text on semi-transparent white bg, pill shape, shadow
- Resume list cards: larger border-radius (12px), card shadow, larger spacing between cards
- Empty state: coral accent

### 5. Templates Page

- Grid gap increased
- Template card: rounded-lg, card shadow
- Selected state: coral border + glow shadow

### 6. Editor Page

- Section cards: rounded-lg with card shadow, larger padding
- Photo upload placeholder: dashed border in coral tone
- Form inputs: bottom border only, coral on focus, larger label-input spacing
- Add-module dashed area: coral-tinted border
- Bottom action bar: buttons get gradient backgrounds + shadows
- Skill level toggle: rounded-full capsule buttons (+ gray/blue/gold colors for levels)

### 7. Preview Page

- Resume card: larger shadow, rounded-lg
- PDF button: coral gradient + shadow

### 8. Photo Page

- Upload zone dashed border: coral tone
- Size/color selectors: selected state with coral gradient background
- Generate button: coral gradient + shadow
- Save button: green gradient + shadow

### 9. Mine Page

- Resume cards: larger spacing, card shadow, rounded-lg
- Status badges: larger border-radius, softer colors
- Action links: coral for edit, red for delete

### 10. EmptyState Component

- Larger padding, coral accent button with shadow

### 11. ModuleSelector (Bottom Sheet)

- Drag handle bar on top
- Selected module item: coral checkmark
- Rounded-top corners (16px)

### 12. AIOptimizeButton

- Purple-pink gradient background (`#A855F7 → #C084FC`)
- White text, pill shape, shadow
- Loading state: spinning animation

### 13. ResumeRenderer

- Module section titles: coral underline (bottom border)
- Overall card: larger shadow, rounded-lg

### 14. ModuleEditor Components (10 editors)

- Input fields: `border-b border-gray-200`, coral on focus (`focus:border-coral`)
- Add-entry dashed border: coral tone
- Delete button: red-400 with hover feedback
- Skill level chips: rounded-full, level-specific colors (beginner=gray, intermediate=blue, advanced=gold)

---

## Implementation Order

1. `tailwind.config.js` — extend theme with color palette
2. `src/app.scss` — global background gradient
3. Shared components: NavBar, EmptyState, FormInput, ModuleSelector, AIOptimizeButton
4. Pages: index → templates → editor → preview → photo → mine
5. ModuleEditor components (10)
6. ResumeRenderer

---

## Constraints

- `preflight: false` stays (WeChat compatibility)
- No new npm dependencies
- All styling via Tailwind classes + minimal SCSS for gradients (Tailwind classes alone can't express gradients in WeChat mini programs via `bg-gradient-*` without `preflight`)
- Design width 375px, px-to-rpx transform enabled
