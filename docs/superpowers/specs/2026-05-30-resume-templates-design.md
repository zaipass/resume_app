# 简历模板系统设计文档

## 概述

为简历小程序添加 10 套经典简历模板，改造前端以实际应用模板配置（颜色、字体、布局），支持本地数据 + 云数据库双数据源。

## 数据流

```
模板页 (templates/index.tsx)
  → listTemplates()
     → 优先: cloud.callFunction('resumeCRUD', { action: 'listTemplates' })
     → 兜底: 从 src/data/templates.ts 返回本地数据
  → 用户选择模板 → 跳转 editor?templateId=X

编辑器页 (editor/index.tsx)
  → 从 URL params 获取 templateId
  → getTemplateById(id)
     → 优先: 云函数 getTemplate
     → 兜底: 从本地数据查找
  → 将 templateConfig 传递给 ResumeRenderer

预览页 (preview/index.tsx)
  → 从本地草稿获取 resume.templateId
  → getTemplateById(id) 加载模板配置
  → 将 templateConfig 传递给 ResumeRenderer
```

## 10 套模板设计

| # | ID | 名称 | 主题色 | 字体 | 布局 | 间距 | 字号 |
|---|----|------|--------|------|------|------|------|
| 1 | classic-blue | 简约蓝 | #2563EB | PingFang SC | 单栏 | 6 | 11 |
| 2 | navy-business | 商务深蓝 | #1E3A5F | PingFang SC | 单栏 | 6 | 11 |
| 3 | teal-fresh | 清新墨绿 | #0D9488 | PingFang SC | 单栏 | 6 | 11 |
| 4 | warm-orange | 温暖橙红 | #EA580C | PingFang SC | 单栏 | 6 | 11 |
| 5 | elegant-purple | 典雅紫 | #7C3AED | PingFang SC | 单栏 | 6 | 11 |
| 6 | minimal-charcoal | 极简炭黑 | #1F2937 | PingFang SC | 单栏 | 8 | 10 |
| 7 | dual-business | 双栏商务 | #1E3A5F | PingFang SC | 双栏 | 4 | 10 |
| 8 | dual-modern | 双栏现代 | #0891B2 | PingFang SC | 双栏 | 4 | 10 |
| 9 | rose-pink | 玫瑰粉 | #E11D48 | PingFang SC | 单栏 | 6 | 11 |
| 10 | classic-gray | 经典灰 | #4B5563 | PingFang SC | 单栏 | 6 | 11 |

双栏布局：左栏 35%（个人信息、技能、自我评价）、右栏 65%（经历模块）

## 文件变更

### 新建文件

| 文件 | 说明 |
|------|------|
| `src/data/templates.ts` | 10 套模板的本地数据源，导出 `LOCAL_TEMPLATES` 和 `getLocalTemplateById()` |
| `cloud/seedTemplates/index.js` | 云函数，向 templates 集合插入 10 套模板（幂等） |
| `cloud/seedTemplates/package.json` | 依赖 `wx-server-sdk` |
| `cloud/seedTemplates/config.json` | 权限配置 |

### 修改文件

| 文件 | 变更内容 |
|------|----------|
| `src/services/cloud.ts` | `listTemplates()` 和 `getTemplate(id)` 新增本地数据兜底 |
| `src/components/ResumeRenderer/index.tsx` | 接收 `templateConfig` prop，应用主题色、字体、字号、布局 |
| `src/pages/editor/index.tsx` | 根据 templateId 加载模板配置，传给 ResumeRenderer |
| `src/pages/preview/index.tsx` | 根据 templateId 加载模板配置，传给 ResumeRenderer |
| `src/pages/templates/index.tsx` | 处理 thumbnail 为纯色标记的情况，渲染色块+名称 |

## ResumeRenderer 模板应用方案

### Props 变更

```typescript
interface Props {
  resume: Resume
  templateConfig?: TemplateConfig  // 新增
}
```

### 渲染变更

- **primaryColor**: 简历头部背景色、模块标题左侧色条（或文字颜色）
- **fontFamily**: 整个卡片的 `font-family`
- **fontSize**: 基础字号（px, 通过内联 style 设置）
- **layout**: 
  - `single-column`: 当前渲染方式不变
  - `two-column`: flex 容器，左栏 35% 放个人信息+技能+自我评价，右栏 65% 放其他模块
- **spacing**: 模块之间的间距

注意事项：微信小程序不支持动态类名。颜色通过内联 `style={{ color: primaryColor }}` 实现。双栏布局通过 flex 实现。

## 设计取舍

1. **本地+云双源** — 云服务不可用时前端仍可正常工作。本地数据作为兜底而非主要来源。
2. **纯色块作缩略图** — 无需维护截图资源，排布清晰。后续可替换为真实预览图，只需修改 thumbnail 字段。
3. **内联样式实现主题色** — 微信小程序不支持动态 Tailwind 类名拼接，内联 style 是唯一可靠方式。
