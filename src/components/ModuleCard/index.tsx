import { View, Text } from '@tarojs/components'
import type { ResumeModule } from '../../types/resume'
import { MODULE_META } from '../../types/resume'

interface ModuleCardProps {
  module: ResumeModule
  onEdit: () => void
  onAI: (fieldName: string, text: string) => void
  onDelete: () => void
}

export default function ModuleCard({ module, onEdit, onAI, onDelete }: ModuleCardProps) {
  const meta = MODULE_META[module.type]
  return (
    <View className='mx-3 mb-3 bg-white rounded-2xl shadow-card overflow-hidden'>
      <View className='flex items-center justify-between px-4 py-3 bg-gray-50'>
        <Text className='font-medium'>{module.title || meta.label}</Text>
        <View className='flex gap-3'>
          <Text className='text-sm text-gray-500' onClick={onEdit}>编辑</Text>
          <Text className='text-sm text-red-400' onClick={onDelete}>删除</Text>
        </View>
      </View>
      <View className='p-4'>
      </View>
    </View>
  )
}
