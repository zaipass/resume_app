import { View, Text, Image } from '@tarojs/components'

interface EmptyStateProps {
  icon?: string
  text: string
  actionText?: string
  onAction?: () => void
}

export default function EmptyState({ icon, text, actionText, onAction }: EmptyStateProps) {
  return (
    <View className='flex flex-col items-center justify-center py-20'>
      {icon && <Image src={icon} className='w-24 h-24 mb-4' />}
      <Text className='text-gray-400 mb-4'>{text}</Text>
      {actionText && (
        <View className='px-6 py-2 bg-blue-500 text-white rounded-full' onClick={onAction}>
          <Text>{actionText}</Text>
        </View>
      )}
    </View>
  )
}
