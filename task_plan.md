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
- [ ] 调整 CSS 自定义属性（--tw-\* 变量）声明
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
| ---- | ---- | ---- |
| —    | —    | —    |

---

# 证件照上传压缩功能计划

## 目标

在简历编辑页添加证件照上传能力，支持 png/jpg/jpeg/jepg，限制原图 5MB，上传前压缩到约 30KB，并在基本信息区显示缩略图。

## Phases

### Phase 7: 现状梳理

- [x] 确认 `BasicInfo.photoUrl` 已存在
- [x] 确认编辑页已有证件照占位和缩略图区域
- [x] 确认 `ResumeRenderer` 已能渲染 `photoUrl`

### Phase 8: 编辑页上传流程

- [ ] 添加文件类型和 5MB 校验
- [ ] 添加 30KB 压缩逻辑
- [ ] 上传压缩文件到云存储并写入 `basicInfo.photoUrl`
- [ ] 增加上传中状态和用户反馈

### Phase 9: 验证

- [ ] 执行构建或类型检查
- [ ] 记录结果

---

# PRD 输出计划

## 目标

从当前项目代码模块生成一份详细的产品需求文档，覆盖业务域、页面流程、核心组件、数据模型、云端服务和模板渲染逻辑，并保持与现有实现一致。

## Phases

### Phase 10: 需求分析与模块梳理

- [ ] 识别关键页面与用户流程
- [ ] 梳理核心组件与模块边界
- [ ] 梳理云函数与后端职责

### Phase 11: 数据与模板体系总结

- [ ] 复盘数据模型、简历结构与本地/云存储策略
- [ ] 说明模板配置与渲染机制
- [ ] 梳理证件照、PDF、AI 优化等扩展服务

### Phase 12: PRD 撰写

- [ ] 编写产品概述和用户故事
- [ ] 编写页面流程、系统架构、核心交互说明
- [ ] 编写模块职责、数据流、异常处理和约束

### Phase 13: Review

- [ ] 与代码实现对照校验 PRD 一致性
- [ ] 生成最终 Markdown 文档 `PRD.md`
