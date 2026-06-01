# Resume App PRD

## 产品概述

该项目是一款面向求职者的在线简历制作工具，基于 Taro 3.6.23 + React + TypeScript 开发，支持微信小程序。用户可以选择模板、编辑简历模块、上传证件照、预览效果。

## 产品目标

- 提供可视化简历编辑体验，支持模块化添加、排序、隐藏和自定义标题。
- 支持多套简历模板，由本地模板数据提供。
- 支持本地草稿自动保存和简历本地持久化。
- 支持证件照上传与本地 Canvas 处理。

## 用户场景

1. 新用户打开首页，浏览特性并进入模板选择。
2. 选择模板后进入编辑页，填写基础信息、工作意向、教育经历等模块。
3. 添加或删除模块，调整模块顺序，实时预览简历效果。
4. 上传证件照或使用证件照工具处理照片。
5. 预览完成后保存到本地。
6. 在“我的”页面查看、删除已保存的简历记录。

## 支持平台

- 微信小程序

## 关键页面与功能模块

### 1. 首页 `src/pages/index/index.tsx`

- 展示四个入口卡片：制作简历、简历样式、证件照制作、免费模板。
- 使用 `TabBar` 作为底部导航入口。
- 支持进入模板页、免费页和证件照页。

### 2. 免费页 `src/pages/free/index.tsx`

- 提供免费模板、资源或推荐信息入口（当前功能为模板入口扩展页）。
- 通过 TabBar 与其他主导航保持一致。

### 3. 分享页 `src/pages/share/index.tsx`

- 主要用于简历分享和社交传播，当前实现负责分享预览界面，属于出口型页面。

### 4. 我的页 `src/pages/mine/index.tsx`

- 列出用户保存的简历记录。
- 支持查看、打开、删除简历。
- 依赖本地 `listResumes` 接口。

### 5. 模板页 `src/pages/templates/index.tsx`

- 加载模板列表：从本地 `listTemplates()` 获取模板数据。
- 用户点击模板后跳转到 `editor` 页面，携带 `templateId`。
- 使用 `TemplateThumbnail` 渲染模板卡片。

### 6. 编辑页 `src/pages/editor/index.tsx`

核心简历编辑页，负责简历状态管理、模块 CRUD、草稿保存、模板配置与照片上传。

#### 主要职责

- `resume` 数据状态：包括 `title`、`templateId`、`basicInfo`、`modules`、`status` 等。
- 支持从本地草稿加载（`getLocalDraft`）。
- 自动保存草稿：`resume` 变更后 2s debounce 调用 `saveLocalDraft`。
- 加载模板配置：`resume.templateId` 改变时调用 `getTemplateById`。
- 保存操作：调用本地 `saveResume` 并清理本地草稿。
- 预览跳转：保存草稿后跳转 `preview` 页面。
- 证件照上传：支持选择图片、类型校验、大小校验、压缩、本地处理后写入 `basicInfo.photoUrl`。
- 模块管理：添加、删除、移动、隐藏模块，更新字段和值。

#### 编辑模块类型

通过 `ModuleType` 枚举和 `EDITOR_MAP` 映射，编辑页支持以下模块：

- 求职意向
- 教育经历
- 在校经历
- 实习经历
- 工作经历
- 项目经历
- 技能特长
- 奖项证书
- 兴趣爱好
- 自我评价
- 自定义模块

每个模块由独立编辑组件负责，`ModuleEditor` 组件组按照单条对象模块与可重复条目模块两类呈现。

### 7. 预览页 `src/pages/preview/index.tsx`

- 读取本地草稿并渲染 `ResumeRenderer`。

### 8. 证件照页 `src/pages/photo/index.tsx`

- 提供证件照拍摄与处理入口（当前代码已包含独立页面）。
- 使用本地 Canvas 处理照片尺寸调整与背景色填充。

## 核心组件

### `src/components/NavBar/index.tsx`

- 通用顶部导航栏，用于页面标题、返回和操作按钮。

### `src/components/TabBar/index.tsx`

- 固定底部导航，支持首页、免费、分享、我的四个标签。
- 使用 `Taro.redirectTo` 实现标签切换，保持页面独立加载。

### `src/components/ModuleSelector/index.tsx`

- 底部弹出选择器，展示可添加的简历模块。
- 支持多列图标布局和模块快速创建。

### `src/components/ResumeRenderer/index.tsx`

- 简历可视化渲染组件。
- 支持 `templateConfig`：`primaryColor`、`secondaryColor`、`sidebarColor`、`backgroundColor`、`textColor`、`fontFamily`、`layout`、`visualStyle`、`spacing`、`fontSize`、`photoShape`。
- 按模块类型区分 `sidebarModules` 和 `mainModules`，实现两栏/单栏布局策略。
- 渲染方法包括字段值通用渲染、条目标题/副标题/日期、长文本自动换行。

### `src/components/TemplateThumbnail/index.tsx`

- 负责模板缩略图呈现。
- 支持本地模板缩略图字段与颜色块展示。

## 数据模型

### `src/types/resume.ts`

核心模型定义：

- `BasicInfo`
  - `name`, `gender`, `age`, `phone`, `email`, `location`, `photoUrl`
- `ResumeModule`
  - `type`, `order`, `title`, `fields`, `visible?`
- `Resume`
  - `_id?`, `_openid?`, `title`, `templateId`, `basicInfo`, `modules`, `status`, `pdfFileId?`, `createdAt?`, `updatedAt?`
- `ModuleType`
  - 枚举了所有模块类型

### 模块字段形态

- 单对象模块：`JobIntention`, `SelfEvaluation`
- 数组/多条目模块：`Education`, `CampusExperience`, `Internship`, `WorkExperience`, `ProjectExperience`, `Skills`, `Awards`, `Hobbies`
- 自定义模块：`Custom`，字段格式为 `entries: [{ fields: Record<string, string> }]`

### `src/types/template.ts`

模板配置模型包括颜色、布局、字体和间距，用于驱动 `ResumeRenderer` 视觉样式。

## 模板体系

### 本地模板

- 定义在 `src/data/templates.ts`
- 包含 10 个经典模板，带有 `config`、`thumbnail`、`sortOrder`、`isActive`
- 本地模板作为唯一模板数据源，支持离线使用

### 模板数据

- 模板数据来自 `src/data/templates.ts`，包含 10 个经典模板。
- `src/services/cloud.ts` 通过 `getLocalTemplateById` 获取模板并合并配置。

## 服务层

### `src/utils/storage.ts`

本地草稿持久化：使用 `Taro.setStorageSync` 存储 JSON 字符串，支持读取与清理。

### `src/utils/resume.ts`

简历归一化工具：

- 保证 `modules` 顺序
- 强制 `visible` 默认为 `true`
- 为 `Custom` 模块规范化 `entries` 字段
- 为单对象模块与数组模块提供默认字段形态

## 关键交互流程

### 简历编辑流程

1. 用户选择模板进入 `editor`。
2. 页面初始化：若存在 `id` 参数则从本地存储加载简历；否则加载本地草稿。
3. 用户编辑基础信息、模块内容、上传照片。
4. 编辑过程中自动保存草稿到本地。
5. 用户点击保存时，将当前简历写入本地存储。
6. 用户点击预览跳转到 `preview` 页面。

### 预览与导出流程

1. `preview` 页面从本地草稿读取当前简历。
2. 渲染 `ResumeRenderer`。
3. 点击“生成 PDF”（当前为本地模式，暂不支持；可接入服务端导出。）

### 模板选择流程

1. 用户进入模板页面。
2. 页面加载本地模板列表。
3. 用户选择模板后跳转到编辑页并携带 `templateId`。

### 证件照处理流程

1. 用户进入证件照页面或点击编辑页中的上传区域。
2. 选择图片并进行类型与大小校验。
3. 触发本地 Canvas 处理（压缩、尺寸调整、背景色填充），最终获得 `photoUrl`。
4. `ResumeRenderer` 使用 `photoUrl` 展示照片。

## 非功能性需求

- 兼容微信小程序。
- `Tailwind v4` CSS-first 配置，使用 `src/tailwind.css` + `postcss.config.js`。
- 使用 `weapp-tailwindcss` 处理 `:` 变体与 rpx 转换。
- 支持离线草稿保存，减少网络异常对编辑体验的影响。
- 本地存储模式下，数据仅保存在当前设备，无多用户隔离需求。

## 约束与假设

- 编译构建采用 `Taro` + `Tailwind v4`，不再依赖 `taro-plugin-tailwind`。

## 代码模块映射

| 代码模块     | 责任                                   | 主要文件                                                                                                 |
| ------------ | -------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 首页与导航   | 入口展示和导航                         | `src/pages/index/index.tsx`, `src/components/TabBar/index.tsx`                                           |
| 模板选择     | 模板列表与模板进入                     | `src/pages/templates/index.tsx`, `src/components/TemplateThumbnail/index.tsx`, `src/data/templates.ts`   |
| 简历编辑     | 简历状态、模块管理、草稿保存、照片上传 | `src/pages/editor/index.tsx`, `src/components/ModuleSelector/index.tsx`, `src/components/ModuleEditor/*` |
| 简历渲染     | 生成可预览简历页面                     | `src/components/ResumeRenderer/index.tsx`                                                                |
| 预览         | 简历预览渲染                             | `src/pages/preview/index.tsx`                                                                            |
| 本地持久化   | 草稿保存与加载                         | `src/utils/storage.ts`                                                                                   |
| 数据归一化   | 简历结构标准化                         | `src/utils/resume.ts`                                                                                    |
