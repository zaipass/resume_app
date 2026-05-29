import { View, Text, ScrollView } from '@tarojs/components'
import { ModuleType, MODULE_META } from '../../types/resume'

interface ModuleSelectorProps {
  visible: boolean
  existingTypes: ModuleType[]
  onSelect: (type: ModuleType) => void
  onClose: () => void
}

export default function ModuleSelector({ visible, existingTypes, onSelect, onClose }: ModuleSelectorProps) {
  if (!visible) return null
  const available = Object.entries(MODULE_META).filter(([type]) => !existingTypes.includes(type as ModuleType))

  return (
    <View className='fixed inset-0 z-50 bg-black/50' onClick={onClose}>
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
    </View>
  )
}
