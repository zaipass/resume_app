# Session Log: Tailwind CSS v3 → v4 升级

## 2026-05-30

### Phase 1-2: 调研与安装依赖 ✅
- 确认 Target: tailwindcss v4.3.0, weapp-tailwindcss v4.12.0
- 安装 `tailwindcss@^4.3.0 @tailwindcss/postcss@^4.3.0 weapp-tailwindcss@^4.12.0`
- 移除 `taro-plugin-tailwind`
- 创建 `postcss.config.js` 使用 `@tailwindcss/postcss`

### Phase 3-4: 配置迁移 ✅
- 创建 `src/tailwind.css` 包含 `@import "tailwindcss"` + `@theme` 块（自定义颜色、圆角、阴影）
- 更新 `config/index.ts`:
  - 移除 `plugins: ['taro-plugin-tailwind']`
  - 添加 `webpackChain` 使用 `UnifiedWebpackPluginV5`
  - 添加 `appType: 'taro'`, `rem2rpx: true`, `cssEntries` 指向 `src/tailwind.css`
- 清理 `src/app.scss`（移除 `@tailwind components/utilities` 和 `@theme` 块）
- 更新 `src/app.ts` 导入 `./tailwind.css`

### Phase 5: 类名清理 ✅
- 无需修改 gray-* 类名（v4 保留 gray-* 调色板）
- 无需修改 border 修复（现有类名已正确）
- 无 `_` 分隔符需要替换

### Phase 6: 构建验证 ✅
- `npm run build:weapp` 成功 (11.31s)
- 输出验证：`dist/app.wxss` 包含所有 Tailwind v4 类
- `shadow-card`, `shadow-card-lg`, `shadow-sm`, `rounded-*` 等全部正确生成
- 颜色值（自定义 purple/green/blue/teal/pink/orange/warm + gray）均正确
- rpx 转换正常

### 剩余项
- 已添加 `postinstall: "weapp-tw patch"` 脚本
