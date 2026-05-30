import { useState } from 'react'
import { View, Text, ScrollView, Input } from '@tarojs/components'
import { ModuleType, MODULE_META, MODULE_COLORS, MODULE_EMOJI } from '../../types/resume'

interface ModuleSelectorProps {
  visible: boolean
  existingTypes: ModuleType[]
  onSelect: (type: ModuleType, title?: string) => void
  onClose: () => void
}

const COLOR_CLASSES: Record<string, { bg: string; text: string }> = {
  purple: { bg: 'bg-purple-50', text: 'text-purple-400' },
  green:  { bg: 'bg-green-50',  text: 'text-green-400' },
  blue:   { bg: 'bg-blue-50',   text: 'text-blue-400' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-400' },
  pink:   { bg: 'bg-pink-50',   text: 'text-pink-400' },
  teal:   { bg: 'bg-teal-50',   text: 'text-teal-400' },
}

export default function ModuleSelector({ visible, existingTypes, onSelect, onClose }: ModuleSelectorProps) {
  const [showCustomForm, setShowCustomForm] = useState(false)
  const [customTitle, setCustomTitle] = useState('')

  if (!visible) return null
  const available = Object.entries(MODULE_META).filter(([type]) => {
    if (type === ModuleType.Custom) return true
    return !existingTypes.includes(type as ModuleType)
  })

  const handleClose = () => {
    setShowCustomForm(false)
    setCustomTitle('')
    onClose()
  }

  const handleSelect = (type: ModuleType) => {
    if (type === ModuleType.Custom) {
      setShowCustomForm(true)
      setCustomTitle('')
      return
    }
    onSelect(type)
  }

  const handleConfirmCustom = () => {
    const title = customTitle.trim() || '自定义模块'
    onSelect(ModuleType.Custom, title)
    setShowCustomForm(false)
    setCustomTitle('')
  }

  return (
    <View className='fixed inset-0 z-50 bg-overlay-black' onClick={handleClose}>
      <View className='absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl' onClick={(e) => e.stopPropagation()}>
        <View className='flex justify-center pt-3 pb-1'>
          <View className='w-10 h-1 bg-gray-200 rounded-full' />
        </View>
        <Text className='block text-center py-3 font-bold text-base text-gray-800'>添加模块</Text>
        {showCustomForm ? (
          <View className='px-4 pb-6'>
            <Text className='text-xs text-gray-500 block mb-2'>模块标题</Text>
            <Input
              className='border-b border-gray-100 py-3 text-sm mb-5'
              placeholder='如：证书证书、培训经历'
              value={customTitle}
              onInput={e => setCustomTitle(e.detail.value)}
            />
            <View className='flex gap-3'>
              <View className='flex-1 border border-gray-200 rounded-full py-3 text-center' onClick={() => setShowCustomForm(false)}>
                <Text className='text-sm text-gray-500'>取消</Text>
              </View>
              <View className='flex-1 bg-coral-500 rounded-full py-3 text-center' onClick={handleConfirmCustom}>
                <Text className='text-sm text-white font-medium'>确认添加</Text>
              </View>
            </View>
          </View>
        ) : (
          <ScrollView className='max-h-80 px-4 pb-6'>
            {available.length > 0 ? (
              <View className='flex flex-wrap'>
                {available.map(([type, meta]) => {
                  const color = MODULE_COLORS[type as ModuleType]
                  const emoji = MODULE_EMOJI[type as ModuleType]
                  const cls = COLOR_CLASSES[color]
                  return (
                    <View key={type} className='flex flex-col items-center py-3'
                      style='width: 33.33%'
                      onClick={() => handleSelect(type as ModuleType)}>
                      <View className={`w-14 h-14 rounded-full flex items-center justify-center mb-2 ${cls.bg}`}>
                        <Text className={`text-2xl ${cls.text}`}>{emoji}</Text>
                      </View>
                      <Text className='text-xs text-gray-600 text-center'>{meta.label}</Text>
                    </View>
                  )
                })}
              </View>
            ) : (
              <Text className='text-center text-gray-400 py-6 block'>所有模块已添加</Text>
            )}
          </ScrollView>
        )}
      </View>
    </View>
  )
}
