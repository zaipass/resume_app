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
      <Text className='text-gray-400 mb-6'>{text}</Text>
      {actionText && (
        <View className='px-6 py-3 text-white rounded-full bg-coral-500'
          style='box-shadow: 0 4px 12px rgba(255,107,74,0.3)'
          onClick={onAction}>
          <Text>{actionText}</Text>
        </View>
      )}
    </View>
  )
}
