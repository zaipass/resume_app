# 调研发现

## Tailwind CSS v4 关键变更

### 配置模型

- JS 配置 (`tailwind.config.js`) → CSS-first 配置 (`@import "tailwindcss"` + `@theme`)
- 主题扩展从 `theme.extend.colors` 变为 CSS 变量 `--color-*`
- 不再需要 `content` 数组（自动检测）
- 自定义分隔符 (`separator: '_'`) **不再支持** — v4 固定使用 `:`
- 插件注册从 `plugins: [...]` 变为 `@plugin "..."` 在 CSS 中

### PostCSS 变更

- 使用 `@tailwindcss/postcss` 替代 `tailwindcss` PostCSS 插件
- `autoprefixer` 不再需要（v4 内部使用 Lightning CSS）
- 但 Taro 项目可能仍需要 autoprefixer 兼容性

### 类名变更（会影响本项目）

| v3                     | v4                               | 项目中是否使用 |
| ---------------------- | -------------------------------- | -------------- |
| `shadow-sm`            | `shadow-xs`                      | 可能           |
| `shadow` / `shadow-md` | `shadow-sm` / `shadow-md` (不变) | 是             |
| `text-gray-*`          | `text-neutral-*`                 | **大量使用**   |
| `bg-gray-*`            | `bg-neutral-*`                   | **大量使用**   |
| `border-gray-*`        | `border-neutral-*`               | **大量使用**   |
| `rounded-lg`           | `rounded-lg` (不变)              | 是             |
| `rounded-xl`           | `rounded-xl` (不变)              | 是             |
| `rounded-2xl`          | `rounded-2xl` (不变)             | 是             |
| `rounded-full`         | `rounded-full` (不变)            | 是             |
| `outline-none`         | `outline-hidden`                 | 可能           |

### border-color 默认值变更

- v3: `border` 默认使用 `gray-200`
- v4: `border` 默认使用 `currentColor`
- 影响：所有 `border` 样式需要显式指定颜色

## Weapp-tailwindcss 集成方案

### 版本

- `weapp-tailwindcss` (v2+) 支持 Tailwind v3 & v4
- `UnifiedWebpackPluginV5` 是主要入口，支持 Webpack 5

### 关键配置项

- `cssEntries`: Tailwind v4 需要指向包含 `@import "tailwindcss"` 的 CSS 文件
- `rem2rpx`: 将 rem 转换为 rpx（WeChat 适配）
- `appType: 'taro'`: 指定框架为 Taro

### 处理流程

1. Webpack 编译时，插件拦截 CSS 输出
2. 将 `:` 选择器转换为 WXSS 兼容格式
3. 处理 rpx 转换

## 当前项目中的 Tailwind 类名使用

需要通过 grep 确认。预计大量使用：

- `bg-gray-50`, `bg-gray-100`, `bg-gray-800`
- `text-gray-400`, `text-gray-500`
- `border-gray-100`, `border-gray-200`, `border-gray-300`
- `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full`
- `shadow-card`, `shadow-card-lg`, `shadow-sm`, `shadow-md`
- `w-14`, `h-14` 等尺寸类
- `flex`, `flex-col`, `items-center`, `justify-center` 等布局类
- 自定义 `purple-*`, `blue-*`, `green-*`, `orange-*`, `pink-*`, `teal-*`

## 关键决策点

### 1. 分隔符策略

由于 Tailwind v4 不再支持自定义分隔符，现有源码中的类名如果使用了 `_` 分隔符需要改为 `:`。但查看当前 `tailwind.config.js`：

- `separator: '_'` — 这意味着在源码中，类名应写为 `text-gray-500` 而不是 `text:gray-500`？不对，`separator: '_'` 意味着：

  - 源码中使用 `_` 替代 `:`：如 `hover_bg-gray-100` 而不是 `hover:bg-gray-100`
  - 但实际使用中，WXSS 也不支持 `_` 后面的额外字符... 实际上这个配置是把 Tailwind 默认的 `:` 分隔符替换为 `_`

  所以源码中的类名现在是：`bg-gray-50 text-gray-500 p-4` 这样的普通类名（不含分隔符的），以及 `hover_bg-gray-100` 这样的含分隔符的。

  Wait, let me re-read the config. The separator is `_`. So if I have a responsive class like `md:flex`, with `separator: '_'`, I'd write `md_flex` instead. And for pseudo-class variants like `hover:bg-gray-100`, I'd write `hover_bg-gray-100`.

  For the migration: since Tailwind v4 doesn't support custom separators, we need to:

  1. If source code currently uses `_` as separator (like `hover_bg-gray-100`), change to `:` (`hover:bg-gray-100`)
  2. The weapp-tailwindcss webpack plugin will then transform the CSS output to be WXSS-compatible

### 2. gray 颜色迁移

由于 Tailwind v4 移除了 `gray-*`，替换方案：

- `gray-50` → `neutral-50`
- `gray-100` → `neutral-100`
- `gray-200` → `neutral-200`
- `gray-300` → `neutral-300`
- `gray-400` → `neutral-400`
- `gray-500` → `neutral-500`
- `gray-600` → `neutral-600`
- `gray-700` → `neutral-700`
- `gray-800` → `neutral-800`
- `gray-900` → `neutral-900`

或者，在 @theme 块中自定义 gray 颜色来保持向后兼容。

### 3. weapp-tailwindcss 的 postinstall 脚本

`npx weapp-tw patch` 用于修补一些兼容性问题，需要确保运行。

## 当前 Tailwind 版本确认

- Tailwind v4 stable 版本：4.0.x (2025 年初发布)
- 最新版本：4.1.x (2026)

---

# 证件照功能发现

- `BasicInfo` 已有 `photoUrl?: string`，编辑页 `emptyBasicInfo` 也初始化了 `photoUrl`。
- 编辑页基本信息区已有照片占位，当前点击调用 `handlePickPhoto` 跳转到 `/pages/photo/index`，没有回填当前简历。
- `ResumeRenderer` 已按 `basicInfo.photoUrl` 渲染照片，编辑页只需要写入压缩后云存储 fileID。
- Taro 3.6.23 类型中提供 `chooseImage`、`compressImage` 和 `getFileInfo`；`chooseImage.tempFiles` 带原图大小。

## PRD 任务发现

- 项目是基于 Taro 3.6.23 的 React + TypeScript 小程序项目，支持 H5 构建；核心体验为在线简历编辑、模板选择、预览与 PDF 导出。
- 关键页面：`index`、`free`、`share`、`mine`、`templates`、`editor`、`preview`、`photo`。
- 核心业务流：模板选择 → 编辑简历 → 自动本地草稿保存 → 预览/生成 PDF → 云端保存。
- 核心组件：`NavBar`、`TabBar`、`ModuleSelector`、`ResumeRenderer`、10 个 `ModuleEditor` 组件、`TemplateThumbnail`。
- 数据模型由 `src/types/resume.ts` 定义：`Resume` / `BasicInfo` / `ResumeModule` / `ModuleType` ，支持单条对象模块和可重复条目模块。
- 模板体系：`src/data/templates.ts` 提供本地模板备选，`src/services/cloud.ts` 可从云端 `resumeCRUD` 获取并合并模板数据。
- 本地持久化：`src/utils/storage.ts` 保存草稿；`src/utils/resume.ts` 归一化简历数据并保持模块顺序与默认字段形态。
- 云服务：`resumeCRUD`（简历 CRUD + 模板查询）、`generatePDF`（云端 pdfmake PDF 生成）、`processPhoto`（可选 AI 背景去除 + 尺寸处理）、`aiOptimize`（文本优化接口）。
