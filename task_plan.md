# Tailwind CSS v3 → v4 升级计划

## 目标
将 Tailwind CSS 从 v3.4 升级到 v4.x 稳定版，确保 Taro 小程序项目正常构建运行。

## 当前状态
- `tailwindcss: ^3.4.0` + `taro-plugin-tailwind: 1.3.4`
- `tailwind.config.js` 含自定义主题（颜色、圆角、阴影、比例宽高）
- 使用自定义分隔符 `_`（替代 `:`，适配 WXSS）
- `src/app.scss` 使用 `@tailwind components; @tailwind utilities;`
- 插件注册在 `config/index.ts` 中通过 `plugins: ['taro-plugin-tailwind']`

## 目标状态
- `tailwindcss: ^4.x` + `@tailwindcss/postcss` + `weapp-tailwindcss`
- CSS-first 配置（`@import "tailwindcss"` + `@theme` 块）
- 移除 `tailwind.config.js`，全部配置迁移至 CSS
- 移除 `taro-plugin-tailwind`，改用 `UnifiedWebpackPluginV5`

## Phases

### Phase 1: 调研与准备
- [ ] 确认最新稳定 Tailwind v4 版本
- [ ] 确认 weapp-tailwindcss 兼容版本
- [ ] 查找所有 Tailwind 中使用的类名（grep src/）
- [ ] 检查 Tailwind v4 类名变更影响范围

### Phase 2: 安装依赖和基础配置
- [ ] 安装 tailwindcss@^4 @tailwindcss/postcss weapp-tailwindcss
- [ ] 移除 taro-plugin-tailwind
- [ ] 更新 config/index.ts（添加 webpackChain 配置）
- [ ] 创建 postcss.config.js

### Phase 3: 迁移 tailwind.config.js 到 CSS @theme
- [ ] 迁移自定义颜色（purple/blue/green/orange/pink/teal/warm）
- [ ] 迁移自定义圆角（lg/xl/2xl/3xl）
- [ ] 迁移自定义阴影（card/card-lg 等）
- [ ] 迁移比例宽高（2_2, 3_3, ... 12_12 分数布局）
- [ ] 迁移 maxHeight
- [ ] 配置 preflight: false 的等效方案

### Phase 4: 更新 app.scss
- [ ] 将 `@tailwind components; @tailwind utilities;` 替换为 `@import "tailwindcss"`
- [ ] 调整 CSS 自定义属性（--tw-* 变量）声明
- [ ] 添加 @theme 块

### Phase 5: 源文件类名修正
- [ ] 分隔符 `_` → `:`（如 `p-4` → `p-4` 不变，但 `text-gray_500` → `text-gray-500`）
  - 实际项目中使用 `:` 还是 `_`？当 separator 为 `_` 时，源码中 `text-gray-500`。但 Tailwind v4 固定使用 `:`，所以理论上源码可以写 `text-gray-500`，不需要 `_`。
  - 但 CSS 输出中 `:` 不被 WXSS 支持，weapp-tailwindcss 会处理 CSS 输出端转换
- [ ] Tailwind v4 类名重命名（gray→neutral/stone, shadow-sm→shadow-xs 等）
- [ ] border 颜色需要显式指定

### Phase 6: 验证构建
- [ ] 执行 `npm run build:weapp`
- [ ] 修复构建错误
- [ ] 验证产物

## 风险
- WXSS 不支持 `:` 选择器 — weapp-tailwindcss 承担转换职责
- 大量类名变更 — 需要系统性地重命名
- Tailwind v4 默认 border 色改为 currentColor — 影响 border 显示

## 决策日志
| 日期 | 决定 | 原因 |
|------|------|------|
| — | — | — |
