import { View, Text, Image } from '@tarojs/components'
import type { Resume } from '../../types/resume'
import { ModuleType } from '../../types/resume'

interface Props { resume: Resume }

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

export default function ResumeRenderer({ resume }: Props) {
  const { basicInfo, modules } = resume
  const sorted = [...modules].sort((a, b) => a.order - b.order)

  return (
    <View className='bg-white shadow-card-lg rounded-2xl p-6 mx-3 mb-20'>
      {/* Header */}
      <View className='text-center mb-4'>
        {basicInfo.photoUrl && (
          <Image src={basicInfo.photoUrl} className='w-16 h-20 rounded mx-auto mb-2' mode='aspectFill' />
        )}
        <Text className='text-2xl font-bold block'>{basicInfo.name || '姓名'}</Text>
        <Text className='text-xs text-gray-500 mt-1 block'>
          {[basicInfo.age && `${basicInfo.age}岁`, basicInfo.gender, basicInfo.location]
            .filter(Boolean).join(' · ')}
        </Text>
        <Text className='text-xs text-gray-500 block'>{basicInfo.phone} | {basicInfo.email}</Text>
      </View>

      {/* Module content */}
      {sorted.map((mod) => (
        <View key={`${mod.type}-${mod.order}`} className='mb-4'>
          <Text className='text-base font-bold border-b-2 border-gray-800 pb-1 mb-2 block'>
            {mod.title}
          </Text>

          {/* Single object fields (self-evaluation, job-intention) */}
          {!Array.isArray(mod.fields) && typeof mod.fields === 'object' && (
            <View>
              {Object.entries(mod.fields).map(([key, val]) => {
                if (!val) return null
                if (typeof val === 'string' && val.length > 100) {
                  return <Text key={key} className='text-sm text-gray-600 leading-relaxed block mt-2'>{val}</Text>
                }
                return (
                  <Text key={key} className='text-sm text-gray-600 block mt-1'>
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
                <Text className='text-sm text-gray-600 block'>
                  {Object.values(item).filter(v => v).join(' | ')}
                </Text>
              )}
              {typeof item === 'string' && (
                <Text className='text-sm text-gray-600 block'>{item}</Text>
              )}
            </View>
          ))}
        </View>
      ))}
    </View>
  )
}
