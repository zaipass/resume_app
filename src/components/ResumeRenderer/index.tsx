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

// Module types placed in the left column for two-column layout
const LEFT_COLUMN_TYPES = new Set([
  ModuleType.Skills,
  ModuleType.SelfEvaluation,
])

export default function ResumeRenderer({ resume, templateConfig }: Props) {
  const { basicInfo, modules } = resume
  const sorted = [...modules]
    .filter(m => m.visible !== false)
    .sort((a, b) => a.order - b.order)
  const primaryColor = templateConfig?.primaryColor || '#1d4ed8'
  const fontSize = templateConfig?.fontSize || 11
  const fontFamily = templateConfig?.fontFamily || 'PingFang SC'
  const layout = templateConfig?.layout || 'single-column'
  const spacing = templateConfig?.spacing ?? 6

  function renderModule(mod: typeof sorted[0]) {
    // spacing unit * 2 = pixel gap between modules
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
        <Text className='text-xs block text-white opacity-80'>
          {[basicInfo.phone, basicInfo.email].filter(Boolean).join(' | ')}
        </Text>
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
