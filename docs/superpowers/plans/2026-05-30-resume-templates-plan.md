# 简历模板系统 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add 10 classic resume templates with local+cloud data sources, apply template config (colors/fonts/layout) to the frontend preview.

**Architecture:** Local data file (`src/data/templates.ts`) provides 10 template configs; cloud seed function writes matching data to DB. Frontend service layer tries cloud first, falls back to local. ResumeRenderer gains a `templateConfig` prop to apply primaryColor, fontFamily, fontSize, and single/two-column layout.

**Tech Stack:** Taro 3 (React 18), WeChat mini program, WeChat Cloud DB, TypeScript

---

### Task 1: Create local template data source

**Files:**
- Create: `src/data/templates.ts`

- [ ] **Step 1: Create `src/data/templates.ts` with 10 templates and helpers**

This file exports:
- `LOCAL_TEMPLATES` — array of 10 `ResumeTemplate` objects with stable string IDs ('classic-blue', 'navy-business', etc.)
- `getLocalTemplateById(id)` — lookup by stable ID
- `TEMPLATE_THUMBNAIL_COLORS` — maps template ID → color hex for placeholder rendering

```typescript
import type { ResumeTemplate } from '../types/template'

export const TEMPLATE_THUMBNAIL_COLORS: Record<string, string> = {
  'classic-blue': '#2563EB',
  'navy-business': '#1E3A5F',
  'teal-fresh': '#0D9488',
  'warm-orange': '#EA580C',
  'elegant-purple': '#7C3AED',
  'minimal-charcoal': '#1F2937',
  'dual-business': '#1E3A5F',
  'dual-modern': '#0891B2',
  'rose-pink': '#E11D48',
  'classic-gray': '#4B5563',
}

export const LOCAL_TEMPLATES: ResumeTemplate[] = [
  {
    _id: 'classic-blue',
    name: '简约蓝',
    thumbnail: '#2563EB',
    config: { primaryColor: '#2563EB', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 1,
    isActive: true,
  },
  {
    _id: 'navy-business',
    name: '商务深蓝',
    thumbnail: '#1E3A5F',
    config: { primaryColor: '#1E3A5F', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 2,
    isActive: true,
  },
  {
    _id: 'teal-fresh',
    name: '清新墨绿',
    thumbnail: '#0D9488',
    config: { primaryColor: '#0D9488', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 3,
    isActive: true,
  },
  {
    _id: 'warm-orange',
    name: '温暖橙红',
    thumbnail: '#EA580C',
    config: { primaryColor: '#EA580C', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 4,
    isActive: true,
  },
  {
    _id: 'elegant-purple',
    name: '典雅紫',
    thumbnail: '#7C3AED',
    config: { primaryColor: '#7C3AED', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 5,
    isActive: true,
  },
  {
    _id: 'minimal-charcoal',
    name: '极简炭黑',
    thumbnail: '#1F2937',
    config: { primaryColor: '#1F2937', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 8, fontSize: 10 },
    sortOrder: 6,
    isActive: true,
  },
  {
    _id: 'dual-business',
    name: '双栏商务',
    thumbnail: '#1E3A5F',
    config: { primaryColor: '#1E3A5F', fontFamily: 'PingFang SC', layout: 'two-column', spacing: 4, fontSize: 10 },
    sortOrder: 7,
    isActive: true,
  },
  {
    _id: 'dual-modern',
    name: '双栏现代',
    thumbnail: '#0891B2',
    config: { primaryColor: '#0891B2', fontFamily: 'PingFang SC', layout: 'two-column', spacing: 4, fontSize: 10 },
    sortOrder: 8,
    isActive: true,
  },
  {
    _id: 'rose-pink',
    name: '玫瑰粉',
    thumbnail: '#E11D48',
    config: { primaryColor: '#E11D48', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 9,
    isActive: true,
  },
  {
    _id: 'classic-gray',
    name: '经典灰',
    thumbnail: '#4B5563',
    config: { primaryColor: '#4B5563', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 10,
    isActive: true,
  },
]

export function getLocalTemplateById(id: string): ResumeTemplate | undefined {
  return LOCAL_TEMPLATES.find(t => t._id === id)
}
```

- [ ] **Step 2: Commit**

```bash
git add src/data/templates.ts
git commit -m "feat: add local template data source with 10 templates"
```

---

### Task 2: Add cloud service fallback logic

**Files:**
- Modify: `src/services/cloud.ts`

- [ ] **Step 1: Add `getTemplate` cloud function call and local fallback to `listTemplates`**

Replace the entire `src/services/cloud.ts` content:

```typescript
import Taro from '@tarojs/taro'
import type { CloudCallResult, AiOptimizeParams, GeneratePDFParams, ProcessPhotoParams } from '../types/cloud'
import { ResumeTemplate } from '../types/template'
import { LOCAL_TEMPLATES, getLocalTemplateById } from '../data/templates'

const callFunction = async <T>(name: string, data: Record<string, any> = {}): Promise<CloudCallResult<T>> => {
  try {
    const res = await Taro.cloud.callFunction({ name, data })
    return res.result as CloudCallResult<T>
  } catch (err) {
    return { code: -1, message: '云函数调用失败' }
  }
}

// 简历 CRUD
export const saveResume = (resume: any) => callFunction('resumeCRUD', { action: 'save', resume })
export const getResume = (id: string) => callFunction('resumeCRUD', { action: 'get', id })
export const listResumes = () => callFunction('resumeCRUD', { action: 'list' })
export const deleteResume = (id: string) => callFunction('resumeCRUD', { action: 'delete', id })

// AI 优化
export const aiOptimize = (params: AiOptimizeParams) => callFunction<string>('aiOptimize', params)

// PDF 生成
export const generatePDF = (params: GeneratePDFParams) => callFunction<{ fileID: string }>('generatePDF', params)

// 证件照
export const processPhoto = (params: ProcessPhotoParams) => callFunction<{ fileID: string }>('processPhoto', params)

// 模板
export const listTemplates = async (): Promise<CloudCallResult<ResumeTemplate[]>> => {
  try {
    const res = await callFunction<ResumeTemplate[]>('resumeCRUD', { action: 'listTemplates' })
    if (res.code === 0 && res.data && res.data.length > 0) {
      return res
    }
  } catch (e) {
    // Cloud not available, fall through to local
  }
  return { code: 0, data: LOCAL_TEMPLATES, message: 'ok (local)' }
}

export const getTemplateById = async (id: string): Promise<CloudCallResult<ResumeTemplate>> => {
  if (!id) return { code: -1, message: '缺少模板 ID' }
  try {
    const res = await callFunction<ResumeTemplate>('resumeCRUD', { action: 'getTemplate', id })
    if (res.code === 0 && res.data) {
      return res
    }
  } catch (e) {
    // Cloud not available, fall through to local
  }
  const local = getLocalTemplateById(id)
  if (local) return { code: 0, data: local, message: 'ok (local)' }
  return { code: -1, message: '模板不存在' }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/services/cloud.ts
git commit -m "feat: add getTemplateById and local fallback for listTemplates"
```

---

### Task 3: Update templates page to handle color-block thumbnails

**Files:**
- Modify: `src/pages/templates/index.tsx`

- [ ] **Step 1: Update templates page to detect color-based thumbnails**

Replace the template card rendering to check if thumbnail is a color hex string (starts with `#`), and render a color block instead of `<Image>`:

```typescript
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { listTemplates } from '../../services/cloud'
import NavBar from '../../components/NavBar'
import type { ResumeTemplate } from '../../types/template'

function isColorThumbnail(val: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(val)
}

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<ResumeTemplate[]>([])
  const [selectedId, setSelectedId] = useState<string>('')

  useEffect(() => {
    loadTemplates()
  }, [])

  const loadTemplates = async () => {
    try {
      const res = await listTemplates()
      if (res.code === 0 && res.data) {
        setTemplates(res.data as ResumeTemplate[])
      }
    } catch (e) {
      // Cloud not available in dev mode
    }
  }

  const handleSelect = (template: ResumeTemplate) => {
    setSelectedId(template._id)
    Taro.navigateTo({ url: `/pages/editor/index?templateId=${template._id}` })
  }

  return (
    <View className='min-h-screen'>
      <NavBar title='选择模板' />
      <View className='p-3'>
        <Text className='text-base font-semibold block mb-3 text-gray-800'>热门模板</Text>
        <View className='flex flex-wrap justify-between gap-y-3'>
          {templates.map((tpl) => (
            <View
              key={tpl._id}
              className='w-template-card bg-white rounded-2xl overflow-hidden shadow-card'
              onClick={() => handleSelect(tpl)}
            >
              {isColorThumbnail(tpl.thumbnail) ? (
                <View
                  className='w-full h-48 flex items-center justify-center'
                  style={`background-color: ${tpl.thumbnail};`}
                >
                  <Text className='text-white text-lg font-bold'>{tpl.name}</Text>
                </View>
              ) : (
                <Image src={tpl.thumbnail} className='w-full h-48' mode='aspectFill' />
              )}
              <View className='p-3 flex items-center justify-between'>
                <Text className='text-sm text-gray-800'>{tpl.name}</Text>
                <View
                  className={`w-5 h-5 rounded-full border-2 ${
                    selectedId === tpl._id ? 'bg-coral-500 border-coral-500' : 'border-gray-200'
                  }`}
                />
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/templates/index.tsx
git commit -m "feat: render color-block thumbnails for local templates"
```

---

### Task 4: Update ResumeRenderer to apply template config

**Files:**
- Modify: `src/components/ResumeRenderer/index.tsx`

- [ ] **Step 1: Add `templateConfig` prop and apply primaryColor, fontFamily, fontSize, layout**

The renderer gets a new optional `templateConfig` prop. For single-column: apply colors/font. For two-column: split modules into left (personal info, skills, self-evaluation) and right (other modules) columns.

```typescript
import { View, Text, Image } from '@tarojs/components'
import type { Resume } from '../../types/resume'
import { ModuleType } from '../../types/resume'
import type { TemplateConfig } from '../../types/template'

interface Props {
  resume: Resume
  templateConfig?: TemplateConfig
}

function renderFieldValue(val: any): string {
  if (typeof val === 'string') return val
  if (typeof val === 'number') return String(val)
  if (Array.isArray(val)) {
    return val.map(item => {
      if (typeof item === 'object' && item !== null) {
        return Object.values(item).filter(v => v).join(' | ')
      }
      return String(item)
    }).join('；')
  }
  if (typeof val === 'object' && val !== null) {
    return Object.values(val).filter(v => v).join(' | ')
  }
  return ''
}

// Module types that go to the left column in two-column layout
const LEFT_COLUMN_TYPES = new Set([
  ModuleType.Skills,
  ModuleType.SelfEvaluation,
])

export default function ResumeRenderer({ resume, templateConfig }: Props) {
  const { basicInfo, modules } = resume
  const sorted = [...modules].sort((a, b) => a.order - b.order)
  const primaryColor = templateConfig?.primaryColor || '#1d4ed8'
  const fontSize = templateConfig?.fontSize || 11
  const fontFamily = templateConfig?.fontFamily || 'PingFang SC'
  const layout = templateConfig?.layout || 'single-column'
  const spacing = templateConfig?.spacing ?? 6

  function renderModule(mod: typeof sorted[0]) {
    return (
      <View key={`${mod.type}-${mod.order}`} style={{ marginBottom: `${spacing * 2}px` }}>
        <Text
          className='text-base font-bold pb-1 mb-2 block'
          style={{ color: primaryColor, borderBottom: `2px solid ${primaryColor}` }}
        >
          {mod.title}
        </Text>

        {/* Single object fields (self-evaluation, job-intention) */}
        {!Array.isArray(mod.fields) && typeof mod.fields === 'object' && (
          <View>
            {Object.entries(mod.fields).map(([key, val]) => {
              if (!val) return null
              if (typeof val === 'string' && val.length > 100) {
                return <Text key={key} className='text-sm text-gray-600 leading-relaxed block mt-2'
                  style={{ fontSize: `${fontSize}px` }}>{val}</Text>
              }
              return (
                <Text key={key} className='text-sm text-gray-600 block mt-1'
                  style={{ fontSize: `${fontSize}px` }}>
                  {renderFieldValue(val)}
                </Text>
              )
            })}
          </View>
        )}

        {/* Array fields (education, work, etc.) */}
        {Array.isArray(mod.fields) && (mod.fields as any[]).map((item, i) => (
          <View key={i} className='mb-2'>
            {typeof item === 'object' && item !== null && (
              <Text className='text-sm text-gray-600 block'
                style={{ fontSize: `${fontSize}px` }}>
                {Object.values(item).filter(v => v).join(' | ')}
              </Text>
            )}
            {typeof item === 'string' && (
              <Text className='text-sm text-gray-600 block'
                style={{ fontSize: `${fontSize}px` }}>{item}</Text>
            )}
          </View>
        ))}
      </View>
    )
  }

  const leftModules = sorted.filter(m => LEFT_COLUMN_TYPES.has(m.type))
  const rightModules = sorted.filter(m => !LEFT_COLUMN_TYPES.has(m.type))

  return (
    <View
      className='bg-white shadow-card-lg rounded-2xl p-6 mx-3 mb-20'
      style={{ fontFamily }}
    >
      {/* Header with primaryColor background */}
      <View className='text-center mb-4 rounded-xl p-4'
        style={{ backgroundColor: primaryColor }}
      >
        {basicInfo.photoUrl && (
          <Image src={basicInfo.photoUrl} className='w-16 h-20 rounded mx-auto mb-2' mode='aspectFill' />
        )}
        <Text className='text-2xl font-bold block text-white'>{basicInfo.name || '姓名'}</Text>
        <Text className='text-xs mt-1 block text-white opacity-80'>
          {[basicInfo.age && `${basicInfo.age}岁`, basicInfo.gender, basicInfo.location]
            .filter(Boolean).join(' · ')}
        </Text>
        <Text className='text-xs block text-white opacity-80'>{basicInfo.phone} | {basicInfo.email}</Text>
      </View>

      {layout === 'two-column' ? (
        <View className='flex gap-4'>
          {/* Left column: Skills + SelfEvaluation */}
          <View className='w-[35%]'>
            {leftModules.map(m => renderModule(m))}
          </View>
          {/* Right column: all other modules */}
          <View className='w-[65%]'>
            {rightModules.map(m => renderModule(m))}
          </View>
        </View>
      ) : (
        /* Single column: all modules in order */
        <View>
          {sorted.map(m => renderModule(m))}
        </View>
      )}
    </View>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ResumeRenderer/index.tsx
git commit -m "feat: ResumeRenderer applies templateConfig with colors, fonts, and two-column layout"
```

---

### Task 5: Update preview page to load and pass template config

**Files:**
- Modify: `src/pages/preview/index.tsx`

- [ ] **Step 1: Load template config and pass to ResumeRenderer**

```typescript
import { View, Text, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { getLocalDraft } from '../../utils/storage'
import { generatePDF, getTemplateById } from '../../services/cloud'
import NavBar from '../../components/NavBar'
import ResumeRenderer from '../../components/ResumeRenderer'
import type { Resume } from '../../types/resume'
import type { TemplateConfig } from '../../types/template'

export default function PreviewPage() {
  const [resume, setResume] = useState<Resume | null>(null)
  const [templateConfig, setTemplateConfig] = useState<TemplateConfig | undefined>(undefined)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    const draft = getLocalDraft()
    if (draft) {
      try {
        setResume(draft)
        if (draft.templateId && draft.templateId !== 'default') {
          getTemplateById(draft.templateId).then(res => {
            if (res.code === 0 && res.data) {
              setTemplateConfig(res.data.config)
            }
          })
        }
      } catch (e) {}
    }
  }, [])

  const handleGeneratePDF = async () => {
    if (!resume?._id) {
      Taro.showToast({ title: '请先保存简历再生成 PDF', icon: 'none' })
      return
    }
    setGenerating(true)
    try {
      const res = await generatePDF({ resumeId: resume._id! })
      setGenerating(false)
      if (res.code === 0 && res.data) {
        const fileInfo = await Taro.cloud.downloadFile({ fileID: res.data.fileID })
        Taro.openDocument({ filePath: fileInfo.tempFilePath, fileType: 'pdf' })
      } else {
        Taro.showToast({ title: res.message || '生成失败', icon: 'none' })
      }
    } catch (e) {
      setGenerating(false)
      Taro.showToast({ title: 'PDF 生成失败，请稍后重试', icon: 'none' })
    }
  }

  if (!resume) {
    return (
      <View className='min-h-screen'>
        <NavBar title='简历预览' />
        <View className='p-10 text-center'>
          <Text className='text-gray-400'>暂无简历数据，请先编辑简历</Text>
        </View>
      </View>
    )
  }

  return (
    <View className='min-h-screen'>
      <NavBar title='简历预览' />
      <View className='py-3'>
        <ResumeRenderer resume={resume} templateConfig={templateConfig} />
      </View>
      <View className='fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-3'>
        <View className='w-full text-white text-center rounded-full py-3 font-medium bg-coral-500'
          style='box-shadow: 0 4px 12px rgba(255,107,74,0.3)'
          onClick={handleGeneratePDF}>
          <Text>{generating ? '生成中...' : '生成 PDF'}</Text>
        </View>
      </View>
    </View>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/preview/index.tsx
git commit -m "feat: preview page loads template config and passes to ResumeRenderer"
```

---

### Task 6: Create cloud seed function for templates

**Files:**
- Create: `cloud/seedTemplates/index.js`
- Create: `cloud/seedTemplates/package.json`
- Create: `cloud/seedTemplates/config.json`

- [ ] **Step 1: Create `cloud/seedTemplates/package.json`**

```json
{
  "name": "seedTemplates",
  "version": "1.0.0",
  "main": "index.js",
  "dependencies": {
    "wx-server-sdk": "latest"
  }
}
```

- [ ] **Step 2: Create `cloud/seedTemplates/config.json`**

```json
{
  "permissions": {
    "openapi": []
  }
}
```

- [ ] **Step 3: Create `cloud/seedTemplates/index.js`**

This cloud function is idempotent: it checks if templates already exist before inserting.

```javascript
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

const TEMPLATES = [
  {
    _id: 'classic-blue',
    name: '简约蓝',
    thumbnail: '#2563EB',
    config: { primaryColor: '#2563EB', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 1,
    isActive: true,
  },
  {
    _id: 'navy-business',
    name: '商务深蓝',
    thumbnail: '#1E3A5F',
    config: { primaryColor: '#1E3A5F', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 2,
    isActive: true,
  },
  {
    _id: 'teal-fresh',
    name: '清新墨绿',
    thumbnail: '#0D9488',
    config: { primaryColor: '#0D9488', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 3,
    isActive: true,
  },
  {
    _id: 'warm-orange',
    name: '温暖橙红',
    thumbnail: '#EA580C',
    config: { primaryColor: '#EA580C', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 4,
    isActive: true,
  },
  {
    _id: 'elegant-purple',
    name: '典雅紫',
    thumbnail: '#7C3AED',
    config: { primaryColor: '#7C3AED', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 5,
    isActive: true,
  },
  {
    _id: 'minimal-charcoal',
    name: '极简炭黑',
    thumbnail: '#1F2937',
    config: { primaryColor: '#1F2937', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 8, fontSize: 10 },
    sortOrder: 6,
    isActive: true,
  },
  {
    _id: 'dual-business',
    name: '双栏商务',
    thumbnail: '#1E3A5F',
    config: { primaryColor: '#1E3A5F', fontFamily: 'PingFang SC', layout: 'two-column', spacing: 4, fontSize: 10 },
    sortOrder: 7,
    isActive: true,
  },
  {
    _id: 'dual-modern',
    name: '双栏现代',
    thumbnail: '#0891B2',
    config: { primaryColor: '#0891B2', fontFamily: 'PingFang SC', layout: 'two-column', spacing: 4, fontSize: 10 },
    sortOrder: 8,
    isActive: true,
  },
  {
    _id: 'rose-pink',
    name: '玫瑰粉',
    thumbnail: '#E11D48',
    config: { primaryColor: '#E11D48', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 9,
    isActive: true,
  },
  {
    _id: 'classic-gray',
    name: '经典灰',
    thumbnail: '#4B5563',
    config: { primaryColor: '#4B5563', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 10,
    isActive: true,
  },
]

exports.main = async (event, context) => {
  const templates = db.collection('templates')
  let inserted = 0
  let skipped = 0

  for (const tpl of TEMPLATES) {
    try {
      const existing = await templates.doc(tpl._id).get()
      if (existing.data) {
        skipped++
        continue
      }
    } catch (e) {
      // Document doesn't exist, proceed to add
    }
    await templates.add({ data: tpl })
    inserted++
  }

  return {
    code: 0,
    data: { inserted, skipped, total: TEMPLATES.length },
    message: `插入 ${inserted} 条，跳过 ${skipped} 条（已存在）`,
  }
}
```

- [ ] **Step 4: Commit**

```bash
git add cloud/seedTemplates/
git commit -m "feat: add cloud seed function for 10 resume templates"
```

---

### Task 7: Add getTemplate action to resumeCRUD cloud function

**Files:**
- Modify: `cloud/resumeCRUD/index.js`

- [ ] **Step 1: Add `getTemplate` case**

Insert a new case before the `default` case:

```javascript
case 'getTemplate': {
  const { id } = event
  if (!id) return { code: -1, message: '缺少模板 ID' }
  const templates = db.collection('templates')
  try {
    const doc = await templates.doc(id).get()
    if (doc.data) return { code: 0, data: doc.data, message: 'ok' }
    return { code: -1, message: '模板不存在' }
  } catch (e) {
    return { code: -1, message: '模板不存在' }
  }
}
```

Insert after the `listTemplates` case block (after line 55) and before the `default` case (line 57).

- [ ] **Step 2: Commit**

```bash
git add cloud/resumeCRUD/index.js
git commit -m "feat: add getTemplate action to resumeCRUD cloud function"
```

---

### Spec Coverage Check

| Spec requirement | Task | Status |
|---|---|---|
| `src/data/templates.ts` — 10 templates | Task 1 | ✓ |
| `cloud/seedTemplates/` — cloud seed function | Task 6 | ✓ |
| `listTemplates()` with local fallback | Task 2 | ✓ |
| `getTemplateById(id)` with local fallback | Task 2 | ✓ |
| Templates page: color-block thumbnails | Task 3 | ✓ |
| ResumeRenderer: apply template config | Task 4 | ✓ |
| Preview page: load and pass templateConfig | Task 5 | ✓ |
| Editor page: no change needed | — | ✓ (templateId stored in resume, preview loads it) |
| `getTemplate` case in resumeCRUD | Task 7 | ✓ |
