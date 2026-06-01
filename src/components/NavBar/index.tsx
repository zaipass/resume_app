import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'

interface NavBarProps {
  title: string
  showBack?: boolean
  rightText?: string
  onRightClick?: () => void
  noStatusBarPad?: boolean
}

export default function NavBar({ title, showBack = true, rightText, onRightClick, noStatusBarPad }: NavBarProps) {
  const { statusBarHeight } = Taro.getSystemInfoSync()
  const statusPad = noStatusBarPad ? 0 : Math.max(statusBarHeight || 20, 20)

  return (
    <View style={statusPad > 0 ? { paddingTop: `${statusPad}px` } : undefined}>
      <View className='flex items-center justify-between px-4 py-3 bg-white shadow-sm'>
        <View className='w-16'>
          {showBack && (
            <Text className='text-gray-500' onClick={() => Taro.navigateBack()}>返回</Text>
          )}
        </View>
        <Text className='text-lg font-semibold'>{title}</Text>
        <View className='w-16 text-right'>
          {rightText && (
            <Text className='text-gray-500' onClick={onRightClick}>{rightText}</Text>
          )}
        </View>
      </View>
    </View>
  )
}
