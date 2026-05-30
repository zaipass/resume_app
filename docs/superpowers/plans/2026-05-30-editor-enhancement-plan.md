# 简历编辑器增强方案 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在现有 editor 页面内嵌入实时预览 Tab、模块可见性控制、自定义模块功能。

**Architecture:** 渐进增强，在 editor 页面内部增加 Tab 切换（编辑/预览），数据通过 React state 实时共享。新增 Custom 模块类型 + CustomModuleEditor。所有变更限制在 editor 页面和相关组件内，不改云函数、不引入新库。

**Tech Stack:** Taro 3 + TypeScript + Tailwind CSS (微信小程序)

---

## 文件结构

| 文件 | 操作 | 职责 |
|------|------|------|
| `src/types/resume.ts` | 修改 | ResumeModule 增加 visible 字段，ModuleType 增加 Custom |
| `src/pages/editor/index.tsx` | 修改 | 增加编辑/预览 Tab 切换、👁 可见性 toggle、自定义模块创建、预览 Tab 内嵌 ResumeRenderer |
| `src/components/ModuleEditor/CustomModuleEditor.tsx` | 创建 | 自定义模块编辑器（动态字段 + 多条条目） |
| `src/components/ModuleSelector/index.tsx` | 修改 | 增加"自定义模块"入口项 |
| `src/components/ResumeRenderer/index.tsx` | 修改 | 过滤 visible = false 的模块 |

---

### Task 1: 数据模型变更

**Files:**
- Modify: `src/types/resume.ts`

- [ ] **Step 1: ResumeModule 增加 visible 字段**

将：
```typescript
export interface ResumeModule {
  type: ModuleType
  order: number
  title: string
  fields: Record<string, any>
}
```
改为：
```typescript
export interface ResumeModule {
  type: ModuleType
  order: number
  title: string
  fields: Record<string, any>
  visible?: boolean  // 默认 true，false 表示在预览中隐藏
}
```

- [ ] **Step 2: ModuleType 增加 Custom 枚举值**

将 `ModuleType` 枚举末尾（SelfEvaluation 之后）增加：
```typescript
  Custom = 'custom',
```

- [ ] **Step 3: MODULE_META / MODULE_COLORS / MODULE_EMOJI 增加 Custom 条目**

在 `MODULE_META` 中增加：
```typescript
  [ModuleType.Custom]: { label: '自定义', icon: 'custom' },
```

在 `MODULE_COLORS` 中增加：
```typescript
  [ModuleType.Custom]: 'teal',
```

在 `MODULE_EMOJI` 中增加：
```typescript
  [ModuleType.Custom]: '📋',
```

- [ ] **Step 4: 验证编译**

Run: `npm run build:weapp`
Expected: 编译通过，无类型错误

- [ ] **Step 5: Commit**

```bash
git add src/types/resume.ts
git commit -m "feat: add visible field to ResumeModule and Custom module type"
```

---

### Task 2: ResumeRenderer 过滤隐藏模块

**Files:**
- Modify: `src/components/ResumeRenderer/index.tsx`

- [ ] **Step 1: 添加 visible 过滤**

在 `ResumeRenderer` 组件中，模块排序后增加 visible 过滤：

找到：
```typescript
  const sorted = [...modules].sort((a, b) => a.order - b.order)
```

改为：
```typescript
  const sorted = [...modules]
    .filter(m => m.visible !== false)
    .sort((a, b) => a.order - b.order)
```

这会在预览页和编辑器的预览 Tab 中同时生效，因为两者都使用 ResumeRenderer。

- [ ] **Step 2: 验证编译**

Run: `npm run build:weapp`
Expected: 编译通过

- [ ] **Step 3: Commit**

```bash
git add src/components/ResumeRenderer/index.tsx
git commit -m "feat: filter hidden modules in resume renderer"
```

---

### Task 3: 编辑器 Tab 切换 + 模块可见性控制

**Files:**
- Modify: `src/pages/editor/index.tsx`

- [ ] **Step 1: 增加 activeTab state 和 resume 数据兼容处理**

在 EditorPage 组件中，现有 state 变量后增加：
```typescript
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit')
```

修改 `addModule` 函数，为新模块添加 `visible: true`：
找到：
```typescript
    const newModule: ResumeModule = {
      type,
      title: meta.label,
      order: resume.modules.length,
      fields: type === ModuleType.SelfEvaluation || type === ModuleType.JobIntention ? {} : []
    }
```
改为：
```typescript
    const newModule: ResumeModule = {
      type,
      title: meta.label,
      order: resume.modules.length,
      fields: type === ModuleType.SelfEvaluation || type === ModuleType.JobIntention ? {} : [],
      visible: true,
    }
```

- [ ] **Step 2: 增加 toggleModuleVisibility 函数**

在 `moveModule` 之后、`handleSave` 之前增加：
```typescript
  const toggleModuleVisibility = (idx: number) => {
    setResume(prev => {
      const modules = [...prev.modules]
      modules[idx] = { ...modules[idx], visible: modules[idx].visible !== false ? false : true }
      return { ...prev, modules }
    })
  }
```

- [ ] **Step 3: 在模块卡片操作栏增加 👁 按钮**

找到：
```typescript
                    <View className='flex gap-3'>
                      <Text className='text-xs text-gray-400 px-1' onClick={() => moveModule(idx, 'up')}>↑</Text>
                      <Text className='text-xs text-gray-400 px-1' onClick={() => moveModule(idx, 'down')}>↓</Text>
                      <Text className='text-xs text-red-400 px-1' onClick={() => removeModule(idx)}>×</Text>
                    </View>
```

改为：
```typescript
                    <View className='flex gap-3'>
                      <Text className='text-xs text-gray-400 px-1' onClick={() => moveModule(idx, 'up')}>↑</Text>
                      <Text className='text-xs text-gray-400 px-1' onClick={() => moveModule(idx, 'down')}>↓</Text>
                      <Text className={`text-xs px-1 ${mod.visible !== false ? 'text-gray-400' : 'text-gray-300'}`}
                        onClick={() => toggleModuleVisibility(idx)}>
                        {mod.visible !== false ? '👁' : '👁‍🗨'}
                      </Text>
                      <Text className='text-xs text-red-400 px-1' onClick={() => removeModule(idx)}>×</Text>
                    </View>
```

- [ ] **Step 4: 隐藏模块的卡片加半透明样式**

在模块卡片的 className 中，根据 visible 状态添加 opacity 类。找到：
```typescript
                <View key={`${mod.type}-${idx}`} className='bg-white rounded-2xl mb-3 overflow-hidden shadow-card'>
```

改为：
```typescript
                <View key={`${mod.type}-${idx}`} className={`bg-white rounded-2xl mb-3 overflow-hidden shadow-card ${mod.visible === false ? 'opacity-50' : ''}`}>
```

- [ ] **Step 5: 在模块列表上方增加 Tab 切换栏**

找到：
```typescript
      <View className='p-3'>
        {/* Title */}
```

在这之前（在 `<View className='p-3'>` 内部最顶部）增加 Tab 切换栏：
```typescript
        {/* Edit / Preview Tabs */}
        <View className='flex bg-gray-100 rounded-xl p-1 mb-4'>
          <View
            className={`flex-1 text-center py-2 text-sm font-medium rounded-lg ${activeTab === 'edit' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'}`}
            onClick={() => setActiveTab('edit')}
          >
            编辑
          </View>
          <View
            className={`flex-1 text-center py-2 text-sm font-medium rounded-lg ${activeTab === 'preview' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'}`}
            onClick={() => setActiveTab('preview')}
          >
            预览
          </View>
        </View>
```

- [ ] **Step 6: 条件渲染编辑/预览内容**

将 `activeTab` state 与现有渲染内容结合。现有 JSX 从 `{/* Title */}` 到 `{/* Add module button */}` 包裹在编辑 Tab 下：

用 activeTab 条件渲染替换。现有 `{/* Title */}` 到 `{/* Add module button */}` 的整个区块加上 `{activeTab === 'edit' && (...) }`。

找到：
```typescript
        {/* Title */}
        <View className='bg-white rounded-2xl p-4 mb-3 shadow-card'>
          ...
        </View>
        ... (basic info, module list, add button)
```

包裹在：
```typescript
        {activeTab === 'edit' && (
          <>
            {/* Title */}
            <View className='bg-white rounded-2xl p-4 mb-3 shadow-card'>
              ...
            </View>
            ... (existing edit content)
          </>
        )}

        {activeTab === 'preview' && (
          <ResumeRenderer resume={resume} />
        )}
```

注意：确保在文件顶部添加 ResumeRenderer 的 import（如果尚未导入）。

- [ ] **Step 7: 添加 ResumeRenderer import**

在文件顶部 import 区域增加：
```typescript
import ResumeRenderer from '../../components/ResumeRenderer'
```

- [ ] **Step 8: 验证编译**

Run: `npm run build:weapp`
Expected: 编译通过

- [ ] **Step 9: Commit**

```bash
git add src/pages/editor/index.tsx
git commit -m "feat: add edit/preview tabs and module visibility toggle"
```

---

### Task 4: 创建 CustomModuleEditor 组件

**Files:**
- Create: `src/components/ModuleEditor/CustomModuleEditor.tsx`

- [ ] **Step 1: 创建组件文件**

```typescript
import { View, Text, Input } from '@tarojs/components'

interface CustomEntry {
  fields: Record<string, string>
}

interface Props {
  value: { entries?: CustomEntry[] }
  onChange: (value: { entries: CustomEntry[] }) => void
}

export default function CustomModuleEditor({ value, onChange }: Props) {
  const entries = value?.entries || []

  const addEntry = () => {
    onChange({ entries: [...entries, { fields: {} }] })
  }

  const removeEntry = (idx: number) => {
    const next = entries.filter((_, i) => i !== idx)
    onChange({ entries: next })
  }

  const updateFieldKey = (entryIdx: number, oldKey: string, newKey: string) => {
    const next = [...entries]
    const entry = { ...next[entryIdx] }
    const fields = { ...entry.fields }
    if (newKey.trim()) {
      fields[newKey] = fields[oldKey] || ''
      if (oldKey && oldKey !== newKey) delete fields[oldKey]
    }
    entry.fields = fields
    next[entryIdx] = entry
    onChange({ entries: next })
  }

  const updateFieldValue = (entryIdx: number, key: string, val: string) => {
    const next = [...entries]
    const entry = { ...next[entryIdx] }
    entry.fields = { ...entry.fields, [key]: val }
    next[entryIdx] = entry
    onChange({ entries: next })
  }

  const addField = (entryIdx: number) => {
    const next = [...entries]
    const entry = { ...next[entryIdx] }
    entry.fields = { ...entry.fields, ['']: '' }
    next[entryIdx] = entry
    onChange({ entries: next })
  }

  const removeField = (entryIdx: number, key: string) => {
    const next = [...entries]
    const entry = { ...next[entryIdx] }
    const fields = { ...entry.fields }
    delete fields[key]
    entry.fields = fields
    next[entryIdx] = entry
    onChange({ entries: next })
  }

  return (
    <View className='p-4'>
      {entries.map((entry, entryIdx) => (
        <View key={entryIdx} className='mb-4 p-3 bg-gray-50 rounded-xl'>
          <View className='flex justify-between mb-2'>
            <Text className='text-sm font-medium'>条目 {entryIdx + 1}</Text>
            <Text className='text-xs text-red-400 font-medium' onClick={() => removeEntry(entryIdx)}>删除</Text>
          </View>
          {Object.entries(entry.fields).map(([key, val], fieldIdx) => (
            <View key={fieldIdx} className='flex items-center gap-2 mb-2'>
              <Input
                className='flex-[3] border-b border-gray-100 py-2 text-sm'
                placeholder='字段名'
                value={key}
                onInput={e => updateFieldKey(entryIdx, key, e.detail.value)}
              />
              <Text className='text-gray-300 text-xs'>:</Text>
              <Input
                className='flex-[5] border-b border-gray-100 py-2 text-sm'
                placeholder='字段值'
                value={val}
                onInput={e => updateFieldValue(entryIdx, key, e.detail.value)}
              />
              <Text className='text-xs text-gray-400 px-1' onClick={() => removeField(entryIdx, key)}>×</Text>
            </View>
          ))}
          <View className='mt-2'>
            <Text className='text-xs text-teal-500 font-medium' onClick={() => addField(entryIdx)}>+ 添加字段</Text>
          </View>
        </View>
      ))}
      <View className='py-3 border border-dashed border-gray-300 rounded-2xl text-center' onClick={addEntry}>
        <Text className='text-gray-500 font-medium text-sm'>+ 添加条目</Text>
      </View>
    </View>
  )
}
```

- [ ] **Step 2: 验证编译**

Run: `npm run build:weapp`
Expected: 编译通过

- [ ] **Step 3: Commit**

```bash
git add src/components/ModuleEditor/CustomModuleEditor.tsx
git commit -m "feat: add CustomModuleEditor component"
```

---

### Task 5: ModuleSelector 增加自定义模块入口 + Editor 接入自定义模块创建

**Files:**
- Modify: `src/components/ModuleSelector/index.tsx`
- Modify: `src/pages/editor/index.tsx`

- [ ] **Step 1: ModuleSelector 增加自定义模块入口**

在 `ModuleSelector` 底部（ScrollView 内部，available 列表之后，或"所有模块已添加"之后）增加自定义模块创建入口：

```typescript
          {/* Custom module entry */}
          <View className='border-t border-gray-100 pt-3 mt-3'>
            <View className='flex flex-col items-center py-3'
              style='width: 33.33%'
              onClick={() => onSelect('custom' as ModuleType)}>
              <View className='w-14 h-14 rounded-full flex items-center justify-center mb-2 bg-teal-50'>
                <Text className='text-2xl text-teal-400'>📋</Text>
              </View>
              <Text className='text-xs text-gray-600 text-center'>自定义</Text>
            </View>
          </View>
```

- [ ] **Step 2: 在 editor 中处理自定义模块创建（带标题输入）**

在 editor 页面，修改 `addModule` 函数以支持自定义模块的标题输入：

将现有 `addModule` 替换为：
```typescript
  const addModule = (type: ModuleType) => {
    if (type === ModuleType.Custom) {
      // Show a prompt for custom module title
      Taro.showModal({
        title: '自定义模块',
        content: '请输入模块标题（如：证书证书）',
        placeholderText: '模块标题',
        success: (res) => {
          if (res.confirm && res.content?.trim()) {
            const newModule: ResumeModule = {
              type,
              title: res.content.trim(),
              order: resume.modules.length,
              fields: { entries: [] },
              visible: true,
            }
            setResume(prev => ({ ...prev, modules: [...prev.modules, newModule] }))
          }
        }
      })
      setShowModuleSelector(false)
      return
    }
    const meta = MODULE_META[type]
    const newModule: ResumeModule = {
      type,
      title: meta.label,
      order: resume.modules.length,
      fields: type === ModuleType.SelfEvaluation || type === ModuleType.JobIntention ? {} : [],
      visible: true,
    }
    setResume(prev => ({ ...prev, modules: [...prev.modules, newModule] }))
    setShowModuleSelector(false)
  }
```

- [ ] **Step 3: 在 EDITOR_MAP 中注册 CustomModuleEditor**

在 `editor/index.tsx` 顶部，增加 import：
```typescript
import CustomModuleEditor from '../../components/ModuleEditor/CustomModuleEditor'
```

在 EDITOR_MAP 中增加：
```typescript
  [ModuleType.Custom]: CustomModuleEditor,
```

注意：由于 EDITOR_MAP 的类型是 `Record<string, React.ComponentType<any>>`，直接添加 key 即可。

- [ ] **Step 4: 验证编译**

Run: `npm run build:weapp`
Expected: 编译通过

- [ ] **Step 5: Commit**

```bash
git add src/components/ModuleSelector/index.tsx src/pages/editor/index.tsx
git commit -m "feat: add custom module creation flow and ModuleSelector entry"
```

---

### Task 6: 端到端验证

- [ ] **Step 1: 编译检查**

```bash
npm run build:weapp
```

Expected: 编译成功，无错误

- [ ] **Step 2: 功能检查清单**

手动检查以下场景（在微信开发者工具中）：
1. 打开 editor 页面 → 可见"编辑"和"预览"两个 Tab
2. 编辑 Tab 操作不变，模块卡片有 👁 按钮
3. 点击 👁 → 模块半透明隐藏，点击 👁‍🗨 → 恢复正常
4. 切换到预览 Tab → 展示实时简历效果，隐藏模块不显示
5. 在编辑 Tab 修改内容 → 切回预览 Tab 看到最新效果
6. 添加自定义模块 → 弹出标题输入框 → 输入标题后创建
7. 自定义模块编辑器可：添加条目/字段/删除条目/删除字段
8. 预览中自定义模块按标题和字段渲染
9. 保存草稿和预览按钮在底部正常工作
10. 自动保存（2s debounce）正常工作

- [ ] **Step 3: 最终 Commit**

```bash
git add -A
git commit -m "feat: complete editor enhancement with preview tab, visibility, and custom modules"
```
