import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'

interface NavBarProps {
  title: string
  showBack?: boolean
  rightText?: string
  onRightClick?: () => void
}

export default function NavBar({ title, showBack = true, rightText, onRightClick }: NavBarProps) {
  return (
    <View className='flex items-center justify-between px-4 py-3 bg-white shadow-md'>
      <View className='w-16'>
        {showBack && (
          <Text className='text-coral-400' onClick={() => Taro.navigateBack()}>返回</Text>
        )}
      </View>
      <Text className='text-lg font-semibold'>{title}</Text>
      <View className='w-16 text-right'>
        {rightText && (
          <Text className='text-coral-400' onClick={onRightClick}>{rightText}</Text>
        )}
      </View>
    </View>
  )
}
