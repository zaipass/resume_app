# Warm Coral UI Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the basic blue/gray Tailwind UI with a warm coral gradient design system — new color palette, larger rounded corners, soft shadows, and gradient buttons across all pages and components.

**Architecture:** Extend Tailwind config with coral/warm color tokens, add a global page background gradient in `app.scss`, then update every page and component's `className` strings. No structural changes, no new dependencies, no business logic changes.

**Tech Stack:** Taro 3.6.23, React 18, TypeScript, Tailwind CSS, WeChat Mini Program

---

## Task 1: Tailwind Config — Extend Theme

**Files:**
- Modify: `tailwind.config.js`

- [ ] **Step 1: Add color palette, borderRadius, and gradient utilities to theme.extend**

```js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coral: {
          50: '#FFF5F5',
          100: '#FFE8E8',
          200: '#FFC4C4',
          400: '#FF6B6B',
          500: '#FF5252',
          600: '#E55A5A',
        },
        warm: {
          50: '#FFF8F0',
          100: '#FFECD2',
          400: '#FF8E53',
          500: '#FF7A3A',
        }
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'card': '0 2px 12px rgba(255,107,107,0.08)',
        'card-lg': '0 4px 20px rgba(255,107,107,0.12)',
      }
    }
  },
  plugins: [],
  corePlugins: {
    preflight: false
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add tailwind.config.js
git commit -m "feat: extend Tailwind theme with coral color palette and soft shadows"
```

---

## Task 2: Global Page Background

**Files:**
- Modify: `src/app.scss`

- [ ] **Step 1: Add warm gradient background and page reset**

```scss
page {
  background: linear-gradient(180deg, #FFF5F5 0%, #FFF8F0 100%);
  min-height: 100vh;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app.scss
git commit -m "feat: add warm gradient global page background"
```

---

## Task 3: NavBar Component

**Files:**
- Modify: `src/components/NavBar/index.tsx`

- [ ] **Step 1: Replace blue text with coral, add shadow to nav bar**

Replace the className on line 13:

```tsx
<View className='flex items-center justify-between px-4 py-3 bg-white shadow-md'>
```

Replace `text-blue-500` on the back button (line 16) and right button (line 22) with `text-coral-400`:

```tsx
<Text className='text-coral-400' onClick={() => Taro.navigateBack()}>返回</Text>
```

```tsx
<Text className='text-coral-400' onClick={onRightClick}>{rightText}</Text>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/NavBar/index.tsx
git commit -m "feat: update NavBar with coral accents and soft shadow"
```

---

## Task 4: EmptyState Component

**Files:**
- Modify: `src/components/EmptyState/index.tsx`

- [ ] **Step 1: Update button and text styling**

Replace line 14: `<Text className='text-gray-400 mb-4'>` → `<Text className='text-gray-400 mb-6'>`

Replace lines 16-18 (button):
```tsx
<View className='px-6 py-2.5 text-white rounded-full shadow-[0_4px_12px_rgba(255,107,107,0.3)]' 
  style='background: linear-gradient(135deg, #FF6B6B, #FF8E53)'
  onClick={onAction}>
  <Text>{actionText}</Text>
</View>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/EmptyState/index.tsx
git commit -m "feat: update EmptyState with coral gradient button"
```

---

## Task 5: FormInput Component

**Files:**
- Modify: `src/components/FormInput/index.tsx`

- [ ] **Step 1: Refine form row styling with softer separators**

Replace the View className on line 15:
```tsx
<View className='flex items-center px-4 py-3.5 bg-white border-b border-gray-100'>
```

Replace label `Text` on line 18: `<Text className='text-sm text-gray-500'>`

- [ ] **Step 2: Commit**

```bash
git add src/components/FormInput/index.tsx
git commit -m "feat: refine FormInput with softer borders and labels"
```

---

## Task 6: AIOptimizeButton Component

**Files:**
- Modify: `src/components/AIOptimizeButton/index.tsx`

- [ ] **Step 1: Replace solid purple with gradient button**

Replace the View on line 35:
```tsx
<View className='ml-2 px-2.5 py-1 rounded-full text-white shadow-sm' 
  style='background: linear-gradient(135deg, #A855F7, #C084FC)'
  onClick={handleAI}>
  <Text className='text-xs text-white'>AI优化</Text>
</View>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/AIOptimizeButton/index.tsx
git commit -m "feat: update AI button with purple gradient pill style"
```

---

## Task 7: ModuleSelector Component (Bottom Sheet)

**Files:**
- Modify: `src/components/ModuleSelector/index.tsx`

- [ ] **Step 1: Add drag handle, update panel and items styling**

Replace the inner View (lines 17-30):
```tsx
<View className='absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl' onClick={(e) => e.stopPropagation()}>
  <View className='flex justify-center pt-3 pb-1'>
    <View className='w-10 h-1 bg-gray-200 rounded-full' />
  </View>
  <Text className='block text-center py-3 font-semibold text-base'>添加模块</Text>
  <ScrollView className='max-h-80 px-4 pb-4'>
    {available.map(([type, meta]) => (
      <View key={type} className='flex items-center py-3.5 border-b border-gray-50'
        onClick={() => onSelect(type as ModuleType)}>
        <Text className='text-gray-700'>{meta.label}</Text>
      </View>
    ))}
    {available.length === 0 && (
      <Text className='text-center text-gray-400 py-6 block'>所有模块已添加</Text>
    )}
  </ScrollView>
</View>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ModuleSelector/index.tsx
git commit -m "feat: update ModuleSelector with drag handle and rounded panel"
```

---

## Task 8: Index Page (Welcome)

**Files:**
- Modify: `src/pages/index/index.tsx`

- [ ] **Step 1: Replace entire className strings for warm coral theme**

Replace the outer View on line 38:
```tsx
<View className='min-h-screen'>
```

Replace the hero card View (lines 41-49):
```tsx
<View className='mx-3 mt-4 p-8 rounded-3xl text-white text-center' 
  style='background: linear-gradient(135deg, #FF6B6B, #FF8E53)'>
  <Text className='text-2xl font-bold block mb-2'>欢迎使用</Text>
  <Text className='text-white/80 text-sm block mb-6'>
    求职简历在线制作，轻松创建专业简历，支持丰富的模板和 AI 智能优化，助你拿到心仪 offer。
  </Text>
  <View className='inline-block px-8 py-2.5 bg-white/20 text-white rounded-full font-medium text-sm'
    onClick={handleCreate}>
    <Text>制作简历</Text>
  </View>
</View>
```

Replace list section (lines 51-68):
```tsx
<View className='mx-3 mt-5'>
  <Text className='text-base font-semibold mb-3 block text-gray-800'>我的简历</Text>
  {resumes.length === 0 ? (
    <EmptyState text='暂无简历，立即创建一份吧' actionText='新建简历' onAction={handleCreate} />
  ) : (
    resumes.map((r) => (
      <View key={r._id} className='bg-white p-4 mb-3 rounded-xl shadow-card flex items-center justify-between'
        onClick={() => handleOpenResume(r._id!)}>
        <View>
          <Text className='font-medium text-gray-800 block'>{r.title}</Text>
          <Text className='text-gray-400 text-xs mt-0.5'>
            {r.updatedAt ? new Date(r.updatedAt).toLocaleDateString() : ''} · {r.status === 'draft' ? '草稿' : '已生成'}
          </Text>
        </View>
        <Text className='text-coral-400 text-sm font-medium'>编辑</Text>
      </View>
    ))
  )}
</View>
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/index/index.tsx
git commit -m "feat: redesign index page with coral gradient hero and refined cards"
```

---

## Task 9: Templates Page

**Files:**
- Modify: `src/pages/templates/index.tsx`

- [ ] **Step 1: Update grid and card styling**

Replace the outer View on line 32:
```tsx
<View className='min-h-screen'>
```

Replace the template grid section (lines 35-56):
```tsx
<View className='p-3'>
  <Text className='text-base font-semibold block mb-3 text-gray-800'>热门模板</Text>
  <View className='flex flex-wrap justify-between gap-y-3'>
    {templates.map((tpl) => (
      <View
        key={tpl._id}
        className='w-[48%] bg-white rounded-xl overflow-hidden shadow-card'
        onClick={() => handleSelect(tpl)}
      >
        <Image src={tpl.thumbnail} className='w-full h-48' mode='aspectFill' />
        <View className='p-3 flex items-center justify-between'>
          <Text className='text-sm text-gray-800'>{tpl.name}</Text>
          <View
            className={`w-5 h-5 rounded-full border-2 ${
              selectedId === tpl._id ? 'bg-coral-400 border-coral-400' : 'border-gray-200'
            }`}
          />
        </View>
      </View>
    ))}
  </View>
</View>
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/templates/index.tsx
git commit -m "feat: redesign templates page with warmer card styling"
```

---

## Task 10: Editor Page

**Files:**
- Modify: `src/pages/editor/index.tsx`

- [ ] **Step 1: Update editor page — all className changes**

Replace wrapper, title card, basic info section, module cards, add-module button, bottom bar:

```tsx
<View className='min-h-screen pb-24'>
  <NavBar title='编辑简历' rightText='预览' onRightClick={handlePreview} />

  <View className='p-3'>
    {/* Title */}
    <View className='bg-white rounded-xl p-4 mb-3 shadow-card'>
      <Input className='text-lg font-bold text-center text-gray-800' value={resume.title} placeholder='简历标题'
        onInput={e => setResume(prev => ({ ...prev, title: e.detail.value }))} />
    </View>

    {/* Basic Info */}
    <View className='bg-white rounded-xl mb-3 overflow-hidden shadow-card'>
      <Text className='block px-4 py-3 font-semibold text-gray-800'>基本信息</Text>

      <View className='flex justify-center py-4' onClick={handlePickPhoto}>
        {resume.basicInfo.photoUrl ? (
          <Image src={resume.basicInfo.photoUrl} className='w-20 h-24 rounded-lg' mode='aspectFill' />
        ) : (
          <View className='w-20 h-24 border-2 border-dashed border-coral-200 rounded-lg flex items-center justify-center'>
            <Text className='text-coral-400 text-xs'>添加证件照</Text>
          </View>
        )}
      </View>

      <View className='border-b border-gray-100'>
        <Input className='px-4 py-3.5 text-sm' placeholder='姓名 *' value={resume.basicInfo.name}
          onInput={e => updateBasicInfo('name', e.detail.value)} />
      </View>
      <View className='flex border-b border-gray-100'>
        <View className='flex-1 px-4 py-3.5'>
          <Text className='text-sm text-gray-500'>性别 *</Text>
        </View>
        <View className='flex items-center pr-4 gap-6'>
          <View className='flex items-center' onClick={() => updateBasicInfo('gender', '男')}>
            <View className={`w-5 h-5 rounded-full border-2 mr-1.5 flex items-center justify-center ${resume.basicInfo.gender === '男' ? 'border-coral-400' : 'border-gray-300'}`}>
              {resume.basicInfo.gender === '男' && <View className='w-3 h-3 rounded-full bg-coral-400' />}
            </View>
            <Text className='text-sm'>男</Text>
          </View>
          <View className='flex items-center' onClick={() => updateBasicInfo('gender', '女')}>
            <View className={`w-5 h-5 rounded-full border-2 mr-1.5 flex items-center justify-center ${resume.basicInfo.gender === '女' ? 'border-coral-400' : 'border-gray-300'}`}>
              {resume.basicInfo.gender === '女' && <View className='w-3 h-3 rounded-full bg-coral-400' />}
            </View>
            <Text className='text-sm'>女</Text>
          </View>
        </View>
      </View>
      <View className='border-b border-gray-100'>
        <Input className='px-4 py-3.5 text-sm' placeholder='年龄 *' type='number' value={String(resume.basicInfo.age || '')}
          onInput={e => updateBasicInfo('age', parseInt(e.detail.value) || 0)} />
      </View>
      <View className='border-b border-gray-100'>
        <Input className='px-4 py-3.5 text-sm' placeholder='联系方式 *' type='phone' value={resume.basicInfo.phone}
          onInput={e => updateBasicInfo('phone', e.detail.value)} />
      </View>
      <View className='border-b border-gray-100'>
        <Input className='px-4 py-3.5 text-sm' placeholder='邮箱 *' value={resume.basicInfo.email}
          onInput={e => updateBasicInfo('email', e.detail.value)} />
      </View>
      <View>
        <Input className='px-4 py-3.5 text-sm' placeholder='现居城市（选填）' value={resume.basicInfo.location || ''}
          onInput={e => updateBasicInfo('location', e.detail.value)} />
      </View>
    </View>

    {/* Module list */}
    <View className='mb-3'>
      <View className='flex items-center justify-between px-1 mb-3'>
        <Text className='font-semibold text-gray-800'>模块管理</Text>
      </View>
      {sortedModules.map((mod, idx) => {
        const EditorComponent = EDITOR_MAP[mod.type]
        return (
          <View key={`${mod.type}-${idx}`} className='bg-white rounded-xl mb-3 overflow-hidden shadow-card'>
            <View className='flex items-center justify-between px-4 py-2.5 text-gray-600'>
              <Text className='text-sm font-medium'>{mod.title}</Text>
              <View className='flex gap-3'>
                <Text className='text-xs text-gray-400 px-1' onClick={() => moveModule(idx, 'up')}>↑</Text>
                <Text className='text-xs text-gray-400 px-1' onClick={() => moveModule(idx, 'down')}>↓</Text>
                <Text className='text-xs text-red-400 px-1' onClick={() => removeModule(idx)}>×</Text>
              </View>
            </View>
            {EditorComponent && (
              <EditorComponent
                value={mod.fields}
                onChange={(fields: any) => updateModuleFields(idx, fields)}
              />
            )}
          </View>
        )
      })}
    </View>

    {/* Add module button */}
    <View className='py-4 border-2 border-dashed border-coral-200 rounded-xl text-center'
      onClick={() => setShowModuleSelector(true)}>
      <Text className='text-coral-400 font-medium'>+ 添加模块</Text>
    </View>
  </View>

  {/* Bottom bar */}
  <View className='fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-3 flex gap-3'>
    <View className='flex-1 border border-coral-400 text-coral-400 rounded-full py-2.5 text-center font-medium text-sm'
      onClick={handleSave}>
      <Text>保存草稿</Text>
    </View>
    <View className='flex-1 text-white rounded-full py-2.5 text-center font-medium text-sm shadow-[0_4px_12px_rgba(255,107,107,0.3)]'
      style='background: linear-gradient(135deg, #FF6B6B, #FF8E53)'
      onClick={handlePreview}>
      <Text>预览简历</Text>
    </View>
  </View>

  <ModuleSelector ... />
</View>
```

**Note:** Replace the `<Button>` imports with `<Text>` wrapped in `<View>` for bottom bar buttons, since Taro `<Button>` has built-in styles that interfere with gradient backgrounds. Add `hoverClass='none'` to avoid click flash.

- [ ] **Step 2: Commit**

```bash
git add src/pages/editor/index.tsx
git commit -m "feat: redesign editor page with coral theme cards and gradient buttons"
```

---

## Task 11: Preview Page

**Files:**
- Modify: `src/pages/preview/index.tsx`

- [ ] **Step 1: Update page wrapper and bottom bar**

Replace outer Views and bottom bar:

```tsx
<View className='min-h-screen'>
  <NavBar title='简历预览' />
  <View className='py-3'>
    <ResumeRenderer resume={resume} />
  </View>
  <View className='fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-3'>
    <View className='w-full text-white text-center rounded-full py-3 font-medium shadow-[0_4px_12px_rgba(255,107,107,0.3)]'
      style='background: linear-gradient(135deg, #FF6B6B, #FF8E53)'
      onClick={handleGeneratePDF}>
      <Text>{generating ? '生成中...' : '生成 PDF'}</Text>
    </View>
  </View>
</View>
```

Replace the empty state text (line 49):
```tsx
<View className='min-h-screen'>
  <NavBar title='简历预览' />
  <View className='p-10 text-center'>
    <Text className='text-gray-400'>暂无简历数据，请先编辑简历</Text>
  </View>
</View>
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/preview/index.tsx
git commit -m "feat: redesign preview page with gradient PDF button"
```

---

## Task 12: Photo Page

**Files:**
- Modify: `src/pages/photo/index.tsx`

- [ ] **Step 1: Update photo page — upload zone, size/bg selectors, buttons**

Key className changes:

Upload zone (line 101):
```tsx
<View className='w-full h-48 border-2 border-dashed border-coral-200 rounded-xl flex flex-col items-center justify-center bg-white mb-4'>
```

Photo action buttons (lines 104-105):
```tsx
<Button className='text-white text-sm font-medium rounded-full px-6 py-2' style='background: linear-gradient(135deg, #FF6B6B, #FF8E53)' onClick={handleChooseImage}>相册选取</Button>
<Button className='text-white text-sm font-medium rounded-full px-6 py-2' style='background: linear-gradient(135deg, #FF8E53, #FFA94D)' onClick={handleTakePhoto}>在线拍摄</Button>
```

Link texts (lines 112-113):
```tsx
<Text className='text-coral-400 text-sm font-medium' onClick={handleChooseImage}>重新选择</Text>
<Text className='text-coral-400 text-sm font-medium' onClick={handleTakePhoto}>重新拍摄</Text>
```

Size card (line 119): `<View className='bg-white rounded-xl p-4 mb-3 shadow-card'>`

Size option selected (line 124):
```tsx
className={`flex-1 py-3 rounded-lg border text-center ${selectedSize === opt.key ? 'border-coral-400 text-coral-400 font-medium' : 'border-gray-100 text-gray-600'}`}
```

Bg color card (line 134): `<View className='bg-white rounded-xl p-4 mb-4 shadow-card'>`

Bg option selected (line 139):
```tsx
className={`flex-1 flex items-center gap-2 py-3 px-4 rounded-lg border ${selectedBg === opt.key ? 'border-coral-400' : 'border-gray-100'}`}
```

Generate button (line 149):
```tsx
<View className='w-full text-white text-center rounded-full py-3 font-medium mb-4 shadow-[0_4px_12px_rgba(255,107,107,0.3)]'
  style='background: linear-gradient(135deg, #FF6B6B, #FF8E53)'
  onClick={handleProcess}>
  <Text>{processing ? '生成中...' : '生成证件照'}</Text>
</View>
```

Save button (line 159):
```tsx
<View className='flex-1 text-white text-center rounded-full py-3 font-medium shadow-[0_4px_12px_rgba(34,197,94,0.3)]'
  style='background: linear-gradient(135deg, #22C55E, #4ADE80)'
  onClick={handleSave}>
  <Text>保存到相册</Text>
</View>
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/photo/index.tsx
git commit -m "feat: redesign photo page with coral gradients and refined selectors"
```

---

## Task 13: Mine Page

**Files:**
- Modify: `src/pages/mine/index.tsx`

- [ ] **Step 1: Update card and tag styling**

```tsx
<View className='min-h-screen'>
  <NavBar title='我的简历' showBack={false} rightText='新建' onRightClick={handleCreate} />

  {resumes.length === 0 ? (
    <EmptyState text='还没有简历' actionText='立即创建' onAction={handleCreate} />
  ) : (
    <View className='p-3'>
      {resumes.map((r) => (
        <View key={r._id} className='bg-white rounded-xl p-4 mb-3 shadow-card'>
          <View className='flex items-center justify-between mb-2'>
            <Text className='font-medium text-gray-800'>{r.title}</Text>
            <Text className={`text-xs px-2.5 py-1 rounded-full ${
              r.status === 'draft' ? 'bg-warm-50 text-warm-500' : 'bg-green-50 text-green-600'
            }`}>
              {r.status === 'draft' ? '草稿' : '已生成'}
            </Text>
          </View>
          <Text className='text-xs text-gray-400 block mb-3'>
            更新于 {r.updatedAt ? new Date(r.updatedAt).toLocaleString() : ''}
          </Text>
          <View className='flex gap-4'>
            <Text className='text-coral-400 text-sm font-medium' onClick={() => handleEdit(r._id!)}>编辑</Text>
            {r.pdfFileID && (
              <Text className='text-coral-400 text-sm font-medium'
                onClick={async () => {
                  try {
                    const res = await Taro.cloud.downloadFile({ fileID: r.pdfFileID! })
                    Taro.openDocument({ filePath: res.tempFilePath, fileType: 'pdf' })
                  } catch (e) {
                    Taro.showToast({ title: '打开失败', icon: 'none' })
                  }
                }}>
                查看 PDF
              </Text>
            )}
            <Text className='text-red-400 text-sm font-medium' onClick={() => handleDelete(r._id!)}>删除</Text>
          </View>
        </View>
      ))}
    </View>
  )}
</View>
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/mine/index.tsx
git commit -m "feat: redesign mine page with coral accents and refined cards"
```

---

## Task 14: ResumeRenderer Component

**Files:**
- Modify: `src/components/ResumeRenderer/index.tsx`

- [ ] **Step 1: Update card shadow, section titles to coral**

Replace line 29:
```tsx
<View className='bg-white shadow-card-lg rounded-xl p-6 mx-3 mb-20'>
```

Replace line 46 (module title underline):
```tsx
<Text className='text-base font-bold border-b-2 border-coral-400 pb-1 mb-2 block'>
```

Replace body text colors from `text-gray-700` to `text-gray-600` for softer reading.

- [ ] **Step 2: Commit**

```bash
git add src/components/ResumeRenderer/index.tsx
git commit -m "feat: update ResumeRenderer with coral accents and larger shadow"
```

---

## Task 15: ModuleEditor Components (10 editors)

**Files:**
- Modify: `src/components/ModuleEditor/JobIntentionEditor.tsx`
- Modify: `src/components/ModuleEditor/EducationEditor.tsx`
- Modify: `src/components/ModuleEditor/CampusExperienceEditor.tsx`
- Modify: `src/components/ModuleEditor/InternshipEditor.tsx`
- Modify: `src/components/ModuleEditor/WorkExperienceEditor.tsx`
- Modify: `src/components/ModuleEditor/ProjectExperienceEditor.tsx`
- Modify: `src/components/ModuleEditor/SkillsEditor.tsx`
- Modify: `src/components/ModuleEditor/AwardsEditor.tsx`
- Modify: `src/components/ModuleEditor/HobbiesEditor.tsx`
- Modify: `src/components/ModuleEditor/SelfEvaluationEditor.tsx`

- [ ] **Step 1: Apply consistent input/textarea/add-button styling across all editors**

For each editor, apply these pattern changes:

**Input fields:** `border-b border-gray-100 py-2.5 text-sm` (was `border-b py-2 text-sm`)

**Textareas:** `h-24 p-3 bg-gray-50 rounded-lg text-sm` (was `h-24 p-2 bg-white rounded text-sm`)

**Entry cards (array modules):** `bg-gray-50 rounded-lg p-3 mb-2` (was `bg-gray-50 rounded p-3 mb-2`)

**Add entry dashed border:**
```tsx
<View className='py-3 border border-dashed border-coral-200 rounded-lg text-center'>
  <Text className='text-coral-400 text-sm'>+ 添加条目</Text>
</View>
```
(was `border border-dashed rounded text-center`)

**Delete button:** `text-red-400 text-xs font-medium` (was `text-red-400 text-xs`)

**Skills level toggle:** Replace hard-edged buttons with capsule style:
```tsx
className={`px-3 py-1 rounded-full text-xs ${
  selected ? 'text-white' : 'text-gray-500 bg-gray-100'
}`}
```
with inline styles for selected background colors (beginner=gray, intermediate=blue, advanced=gold).

**Editor section padding:** `p-4` (was implicit/default)

- [ ] **Step 2: Commit**

```bash
git add src/components/ModuleEditor/
git commit -m "feat: refine all module editors with consistent coral styling"
```

---

## Task 16: Final Verification

**Files:** All changed files

- [ ] **Step 1: Build the project**

```bash
npm run build:weapp
```

- [ ] **Step 2: Verify build succeeds with no errors**

- [ ] **Step 3: Open `dist/` in WeChat DevTools and visually check each page**

- [ ] **Step 4: Commit any final tweaks**

```bash
git add .
git commit -m "chore: final UI polish after visual review"
```
