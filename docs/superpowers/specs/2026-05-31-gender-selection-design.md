# 性别选择 UI/UX 优化

## 当前状态

`src/pages/editor/index.tsx:359-398` — 自定义 radio 圆圈（20px），点击切换 `'男'` / `'女'`。
选中态为珊瑚色填充点，未选中为空圆圈 + 灰色边框。

**问题**：触控区域小（20px），弱光下仅靠颜色区分选中/未选。

## 目标

将 radio 替换为 emoji 芯片切换，提升触控体验和视觉辨识度。

## 设计

### 组件规格

两个并排芯片按钮，点击任一即切换性别：

| 属性 | 选中 | 未选中 |
|------|------|--------|
| 背景 | `bg-[#fff5f5]`（浅珊瑚） | `bg-white` |
| 边框 | `border-2 border-coral-500` | `border-2 border-gray-200` |
| 文字颜色 | `text-coral-500 font-medium` | `text-gray-400` |
| emoji | 正常渲染 | `opacity-40` |
| 圆角 | `rounded-2xl` (16px) | 同 |
| 内边距 | `px-[18px] py-2` | 同 |
| 间距 | 两芯片 `gap-3` (12px) | — |

### 代码改动范围

**仅改动** `src/pages/editor/index.tsx:359-398`，将 radio 样式的两个 `<View>` 替换为芯片样式。

不涉及：类型定义、存储、预览渲染、其他组件。

### JSX 结构

```
<View className="flex items-center pr-4 gap-3">
  <View className="芯片样式(选中/未选)" onClick={() => updateBasicInfo('gender', '男')}>
    <Text>👨</Text>
    <Text>男</Text>
  </View>
  <View className="芯片样式(选中/未选)" onClick={() => updateBasicInfo('gender', '女')}>
    <Text>👩</Text>
    <Text>女</Text>
  </View>
</View>
```

## 注意事项

- 👨👩 emoji 在不同系统（iOS/Android）渲染风格不同，以真机效果为准
- 使用 Tailwind 静态类名（`bg-[#fff5f5]`、`px-[18px]`）确保小程序构建兼容
- 不引入新组件文件，直接内联修改
