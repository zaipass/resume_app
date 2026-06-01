import { View, Text, Image } from '@tarojs/components'
import type { CustomModuleFields, Resume, ResumeModule } from '../../types/resume'
import { ModuleType } from '../../types/resume'
import type { TemplateConfig } from '../../types/template'
import { resolveFileSrc } from '../../utils/fileStorage'

interface Props {
  resume: Resume
  templateConfig?: TemplateConfig
}

interface RenderOptions {
  compact?: boolean
  muted?: boolean
  timeline?: boolean
  card?: boolean
}

const SIDEBAR_MODULE_TYPES = new Set<ModuleType>([
  ModuleType.JobIntention,
  ModuleType.Skills,
  ModuleType.Awards,
  ModuleType.Hobbies,
  ModuleType.SelfEvaluation,
])

const LONG_TEXT_KEYS = new Set(['description', 'content', 'summary'])

function renderFieldValue(val: any): string {
  if (typeof val === 'string') return val
  if (typeof val === 'number') return String(val)
  if (Array.isArray(val)) {
    return val.map(item => renderFieldValue(item)).filter(Boolean).join(' / ')
  }
  if (typeof val === 'object' && val !== null) {
    return Object.values(val).map(item => renderFieldValue(item)).filter(Boolean).join(' / ')
  }
  return ''
}

function firstValue(item: Record<string, any>, keys: string[]): string {
  for (const key of keys) {
    const val = item[key]
    if (typeof val === 'string' && val.trim()) return val
    if (typeof val === 'number') return String(val)
  }
  return ''
}

function dateRange(item: Record<string, any>): string {
  return [item.startDate, item.endDate].filter(Boolean).join(' - ')
}

function entryTitle(type: ModuleType, item: Record<string, any>): string {
  switch (type) {
    case ModuleType.Education:
      return firstValue(item, ['school'])
    case ModuleType.WorkExperience:
    case ModuleType.Internship:
      return firstValue(item, ['company'])
    case ModuleType.ProjectExperience:
      return firstValue(item, ['name'])
    case ModuleType.CampusExperience:
      return firstValue(item, ['org'])
    case ModuleType.Awards:
      return firstValue(item, ['name'])
    case ModuleType.Skills:
    case ModuleType.Hobbies:
      return firstValue(item, ['name'])
    default:
      return firstValue(item, ['title', 'name', 'company', 'school', 'org'])
  }
}

function entrySubtitle(type: ModuleType, item: Record<string, any>): string {
  switch (type) {
    case ModuleType.Education:
      return [item.degree, item.major].filter(Boolean).join(' / ')
    case ModuleType.WorkExperience:
    case ModuleType.Internship:
      return firstValue(item, ['position'])
    case ModuleType.ProjectExperience:
      return firstValue(item, ['role'])
    case ModuleType.CampusExperience:
      return firstValue(item, ['role'])
    case ModuleType.Awards:
      return firstValue(item, ['issuer'])
    case ModuleType.Skills:
      return firstValue(item, ['level'])
    case ModuleType.Hobbies:
      return firstValue(item, ['description'])
    default:
      return ''
  }
}

function entryExtra(type: ModuleType, item: Record<string, any>): string {
  switch (type) {
    case ModuleType.Education:
      return item.gpa ? `GPA: ${item.gpa}` : ''
    case ModuleType.ProjectExperience:
      return item.techStack ? `技术栈: ${item.techStack}` : ''
    case ModuleType.Awards:
      return firstValue(item, ['date'])
    default:
      return ''
  }
}

export default function ResumeRenderer({ resume, templateConfig }: Props) {
  const { basicInfo, modules } = resume
  const sorted = [...modules]
    .filter(m => m.visible !== false)
    .sort((a, b) => a.order - b.order)
  const primaryColor = templateConfig?.primaryColor || '#2F3746'
  const secondaryColor = templateConfig?.secondaryColor || '#E5E7EB'
  const sidebarColor = templateConfig?.sidebarColor || primaryColor
  const backgroundColor = templateConfig?.backgroundColor || '#FFFFFF'
  const textColor = templateConfig?.textColor || '#1F2937'
  const fontSize = templateConfig?.fontSize || 10
  const fontFamily = templateConfig?.fontFamily || 'PingFang SC'
  const visualStyle = templateConfig?.visualStyle || 'minimal-frame'
  const spacing = templateConfig?.spacing ?? 6
  const photoShape = templateConfig?.photoShape || 'circle'
  const photoClassName = photoShape === 'circle' ? 'rounded-full' : 'rounded-lg'

  const sidebarModules = sorted.filter(m => SIDEBAR_MODULE_TYPES.has(m.type))
  const mainModules = sorted.filter(m => !SIDEBAR_MODULE_TYPES.has(m.type))

  function renderSectionTitle(title: string, options: RenderOptions = {}) {
    if (options.muted) {
      return (
        <Text
          className='text-sm font-bold pb-1 mb-2 block'
          style={{ color: '#FFFFFF', borderBottom: '1px solid rgba(255,255,255,0.55)' }}
        >
          {title}
        </Text>
      )
    }

    if (visualStyle === 'accent-card' || options.card) {
      return (
        <View className='flex items-center mb-2'>
          <View className='mr-2 rounded-full' style={{ width: '7px', height: '18px', backgroundColor: primaryColor }} />
          <Text className='text-base font-bold' style={{ color: textColor }}>{title}</Text>
        </View>
      )
    }

    if (visualStyle === 'minimal-frame') {
      return (
        <Text
          className='text-base font-bold pb-1 mb-3 block'
          style={{ color: textColor, borderBottom: `1px solid ${primaryColor}` }}
        >
          {title}
        </Text>
      )
    }

    return (
      <Text
        className='text-base font-bold pb-1 mb-2 block'
        style={{ color: primaryColor, borderBottom: `2px solid ${primaryColor}` }}
      >
        {title}
      </Text>
    )
  }

  function renderContactBlock(muted = false) {
    const color = muted ? '#FFFFFF' : textColor
    const weakColor = muted ? 'rgba(255,255,255,0.72)' : '#6B7280'
    const items = [
      ['Phone', basicInfo.phone],
      ['Email', basicInfo.email],
      ['Location', basicInfo.location],
      ['Info', [basicInfo.age && `${basicInfo.age}岁`, basicInfo.gender].filter(Boolean).join(' / ')],
    ].filter(([, value]) => value)

    return (
      <View style={{ marginBottom: `${spacing * 2}px` }}>
        {renderSectionTitle('Contact', { muted })}
        {items.map(([label, value]) => (
          <View key={label} className='mb-2'>
            <Text className='text-xs font-bold block' style={{ color }}>{label}</Text>
            <Text className='text-xs block' style={{ color: weakColor, fontSize: `${fontSize}px` }}>{value}</Text>
          </View>
        ))}
      </View>
    )
  }

  function renderPlainObject(fields: Record<string, any>, options: RenderOptions) {
    return (
      <View>
        {Object.entries(fields).map(([key, val]) => {
          if (!val) return null
          const value = renderFieldValue(val)
          if (!value) return null

          if (LONG_TEXT_KEYS.has(key) || value.length > 72) {
            return (
              <Text
                key={key}
                className='text-sm leading-relaxed block mt-1'
                style={{ color: options.muted ? 'rgba(255,255,255,0.78)' : '#4B5563', fontSize: `${fontSize}px` }}
              >
                {value}
              </Text>
            )
          }

          return (
            <Text
              key={key}
              className='text-sm block mt-1'
              style={{ color: options.muted ? 'rgba(255,255,255,0.78)' : '#4B5563', fontSize: `${fontSize}px` }}
            >
              {value}
            </Text>
          )
        })}
      </View>
    )
  }

  function renderArrayItem(type: ModuleType, item: any, index: number, options: RenderOptions) {
    if (typeof item !== 'object' || item === null) {
      return (
        <Text
          key={index}
          className='text-sm block mb-1'
          style={{ color: options.muted ? 'rgba(255,255,255,0.78)' : '#4B5563', fontSize: `${fontSize}px` }}
        >
          {renderFieldValue(item)}
        </Text>
      )
    }

    const title = entryTitle(type, item)
    const subtitle = entrySubtitle(type, item)
    const period = dateRange(item)
    const extra = entryExtra(type, item)
    const description = firstValue(item, ['description', 'content'])
    const mutedBodyColor = options.muted ? 'rgba(255,255,255,0.78)' : '#4B5563'
    const mutedTitleColor = options.muted ? '#FFFFFF' : textColor
    const entry = (
      <View className={options.compact ? 'mb-2' : 'mb-3'}>
        <View className='flex justify-between items-start'>
          <Text className='text-sm font-bold flex-1' style={{ color: mutedTitleColor, fontSize: `${fontSize + 1}px` }}>
            {title || subtitle || renderFieldValue(item)}
          </Text>
          {period && (
            <Text className='text-xs ml-2' style={{ color: mutedBodyColor, fontSize: `${fontSize - 1}px` }}>
              {period}
            </Text>
          )}
        </View>
        {subtitle && !options.compact && (
          <Text className='text-xs block mt-0.5' style={{ color: mutedBodyColor, fontSize: `${fontSize}px` }}>
            {subtitle}
          </Text>
        )}
        {extra && (
          <Text className='text-xs block mt-0.5' style={{ color: mutedBodyColor, fontSize: `${fontSize}px` }}>
            {extra}
          </Text>
        )}
        {description && !options.compact && (
          <Text className='text-xs leading-relaxed block mt-1' style={{ color: mutedBodyColor, fontSize: `${fontSize}px` }}>
            {description}
          </Text>
        )}
      </View>
    )

    if (!options.timeline) return <View key={index}>{entry}</View>

    return (
      <View key={index} className='flex'>
        <View className='mr-3 items-center'>
          <View className='rounded-full' style={{ width: '9px', height: '9px', backgroundColor: primaryColor }} />
          <View style={{ width: '1px', height: '56px', marginLeft: '4px', backgroundColor: secondaryColor }} />
        </View>
        <View className='flex-1'>{entry}</View>
      </View>
    )
  }

  function renderCustomModule(mod: ResumeModule, options: RenderOptions) {
    const customFields = mod.fields as CustomModuleFields
    return (
      <View>
        {(customFields.entries || []).map((entry, i) => {
          const fields = Object.entries(entry.fields || {}).filter(([, val]) => val)
          if (fields.length === 0) return null

          return (
            <View key={i} className='mb-2'>
              {fields.map(([name, val]) => (
                <View key={name} className='flex mb-1'>
                  <Text className='text-sm mr-2' style={{ color: options.muted ? '#FFFFFF' : '#6B7280', fontSize: `${fontSize}px` }}>
                    {name || '字段'}:
                  </Text>
                  <Text className='text-sm flex-1' style={{ color: options.muted ? 'rgba(255,255,255,0.78)' : '#4B5563', fontSize: `${fontSize}px` }}>
                    {val}
                  </Text>
                </View>
              ))}
            </View>
          )
        })}
      </View>
    )
  }

  function renderModule(mod: ResumeModule, options: RenderOptions = {}) {
    const moduleContent = (
      <View>
        {renderSectionTitle(mod.title, options)}
        {mod.type === ModuleType.Custom && renderCustomModule(mod, options)}
        {mod.type !== ModuleType.Custom && !Array.isArray(mod.fields) && typeof mod.fields === 'object' && (
          renderPlainObject(mod.fields, options)
        )}
        {mod.type !== ModuleType.Custom && Array.isArray(mod.fields) && (
          <View>
            {(mod.fields as any[]).map((item, i) => renderArrayItem(mod.type, item, i, options))}
          </View>
        )}
      </View>
    )

    if (visualStyle === 'accent-card' && !options.muted) {
      return (
        <View key={`${mod.type}-${mod.order}`} className='bg-white rounded-lg p-4 shadow-card' style={{ marginBottom: `${spacing * 2}px` }}>
          {moduleContent}
        </View>
      )
    }

    return (
      <View key={`${mod.type}-${mod.order}`} style={{ marginBottom: `${spacing * 2}px` }}>
        {moduleContent}
      </View>
    )
  }

  function renderNameBlock(inverted = false) {
    const color = inverted ? '#FFFFFF' : textColor
    const mutedColor = inverted ? 'rgba(255,255,255,0.78)' : '#6B7280'

    return (
      <View>
        <Text className='text-2xl font-bold block' style={{ color }}>
          {basicInfo.name || '姓名'}
        </Text>
        <Text className='text-xs mt-1 block' style={{ color: mutedColor }}>
          {[basicInfo.age && `${basicInfo.age}岁`, basicInfo.gender, basicInfo.location].filter(Boolean).join(' / ')}
        </Text>
      </View>
    )
  }

  function renderPhoto(size = '72px') {
    if (!basicInfo.photoUrl) {
      return <View className={photoClassName} style={{ width: size, height: size, backgroundColor: secondaryColor }} />
    }

    return <Image src={resolveFileSrc(basicInfo.photoUrl)} className={photoClassName} style={{ width: size, height: size }} mode='aspectFill' />
  }

  if (visualStyle === 'left-sidebar') {
    return (
      <View className='bg-white shadow-card-lg rounded-lg overflow-hidden mx-3 mb-20 flex' style={{ fontFamily, backgroundColor }}>
        <View className='px-5 py-6' style={{ width: '35%', backgroundColor: sidebarColor }}>
          <View className='mb-6 flex justify-center'>{renderPhoto('76px')}</View>
          {renderContactBlock(true)}
          {sidebarModules.map(m => renderModule(m, { compact: true, muted: true }))}
        </View>
        <View className='flex-1 px-5 py-6'>
          <View className='mb-8 pb-4' style={{ borderBottom: `1px solid ${secondaryColor}` }}>
            {renderNameBlock()}
          </View>
          {mainModules.map(m => renderModule(m))}
        </View>
      </View>
    )
  }

  if (visualStyle === 'top-band-sidebar') {
    return (
      <View className='bg-white shadow-card-lg rounded-lg overflow-hidden mx-3 mb-20' style={{ fontFamily, backgroundColor }}>
        <View className='px-7 py-6 flex items-center' style={{ backgroundColor: primaryColor }}>
          <View className='mr-5'>{renderPhoto('82px')}</View>
          <View className='flex-1'>{renderNameBlock(true)}</View>
        </View>
        <View className='flex'>
          <View className='px-5 py-6' style={{ width: '34%', backgroundColor: sidebarColor }}>
            {renderContactBlock(false)}
            {sidebarModules.map(m => renderModule(m, { compact: true }))}
          </View>
          <View className='flex-1 px-5 py-6'>
            {mainModules.map(m => renderModule(m))}
          </View>
        </View>
      </View>
    )
  }

  if (visualStyle === 'split-header') {
    return (
      <View className='bg-white shadow-card-lg rounded-lg overflow-hidden mx-3 mb-20' style={{ fontFamily, backgroundColor }}>
        <View className='flex'>
          <View className='px-6 py-6 flex-1' style={{ backgroundColor: primaryColor }}>
            {renderNameBlock(true)}
          </View>
          <View className='px-5 py-6 flex items-center justify-center' style={{ width: '32%', backgroundColor: secondaryColor }}>
            {renderPhoto('74px')}
          </View>
        </View>
        <View className='flex px-5 py-6'>
          <View className='mr-5' style={{ width: '33%' }}>
            {renderContactBlock(false)}
            {sidebarModules.map(m => renderModule(m, { compact: true }))}
          </View>
          <View className='flex-1'>
            {mainModules.map(m => renderModule(m))}
          </View>
        </View>
      </View>
    )
  }

  if (visualStyle === 'timeline') {
    return (
      <View className='bg-white shadow-card-lg rounded-lg px-7 py-7 mx-3 mb-20' style={{ fontFamily, backgroundColor }}>
        <View className='flex items-center mb-7 pb-5' style={{ borderBottom: `2px solid ${primaryColor}` }}>
          <View className='mr-5'>{renderPhoto('72px')}</View>
          <View className='flex-1'>
            {renderNameBlock()}
            <Text className='text-xs mt-1 block' style={{ color: '#6B7280', fontSize: `${fontSize}px` }}>
              {[basicInfo.phone, basicInfo.email].filter(Boolean).join(' / ')}
            </Text>
          </View>
        </View>
        {sorted.map(m => renderModule(m, { timeline: true }))}
      </View>
    )
  }

  if (visualStyle === 'accent-card') {
    return (
      <View className='shadow-card-lg rounded-lg px-4 py-5 mx-3 mb-20' style={{ fontFamily, backgroundColor }}>
        <View className='rounded-lg px-5 py-5 mb-4 flex items-center' style={{ backgroundColor: primaryColor }}>
          <View className='mr-4'>{renderPhoto('70px')}</View>
          <View className='flex-1'>{renderNameBlock(true)}</View>
        </View>
        {renderContactBlock(false)}
        {sorted.map(m => renderModule(m, { card: true }))}
      </View>
    )
  }

  return (
    <View className='bg-white shadow-card-lg rounded-lg px-7 py-7 mx-3 mb-20' style={{ fontFamily, backgroundColor, border: `2px solid ${primaryColor}` }}>
      <View className='flex items-center justify-between mb-7'>
        <View className='flex-1'>{renderNameBlock()}</View>
        {basicInfo.photoUrl && <View className='ml-4'>{renderPhoto('68px')}</View>}
      </View>
      <View className='mb-5 pb-3' style={{ borderBottom: `1px solid ${secondaryColor}` }}>
        <Text className='text-xs block' style={{ color: '#6B7280', fontSize: `${fontSize}px` }}>
          {[basicInfo.phone, basicInfo.email, basicInfo.location].filter(Boolean).join(' / ')}
        </Text>
      </View>
      {sorted.map(m => renderModule(m))}
    </View>
  )
}
