import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'

interface Tab {
  key: string
  label: string
  icon: string
  activeIcon: string
  url: string
}

const TABS: Tab[] = [
  { key: 'index', label: '首页', icon: '○', activeIcon: '●', url: '/pages/index/index' },
  { key: 'free', label: '免费', icon: '◇', activeIcon: '◆', url: '/pages/free/index' },
  { key: 'share', label: '分享', icon: '◎', activeIcon: '◉', url: '/pages/share/index' },
  { key: 'mine', label: '我的', icon: '□', activeIcon: '■', url: '/pages/mine/index' },
]

interface TabBarProps {
  current: string
}

export default function TabBar({ current }: TabBarProps) {
  const handleTabClick = (tab: Tab) => {
    if (tab.key === current) return
    Taro.redirectTo({ url: tab.url })
  }

  return (
    <View className='fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 safe-bottom z-50'>
      <View className='flex items-center justify-around py-2'>
        {TABS.map(tab => {
          const isActive = tab.key === current
          return (
            <View
              key={tab.key}
              className='flex flex-col items-center justify-center py-1 px-4'
              onClick={() => handleTabClick(tab)}
            >
              <View
                className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 ${
                  isActive ? 'bg-coral-50' : ''
                }`}
              >
                <Text
                  className={`text-xl ${isActive ? 'text-coral-500' : 'text-gray-400'}`}
                >
                  {isActive ? tab.activeIcon : tab.icon}
                </Text>
              </View>
              <Text
                className={`text-xs font-medium ${
                  isActive ? 'text-coral-500' : 'text-gray-400'
                }`}
              >
                {tab.label}
              </Text>
            </View>
          )
        })}
      </View>
    </View>
  )
}
