import { View, Text } from "@tarojs/components";
import Taro from "@tarojs/taro";
import TabBar from "../../components/TabBar";

const GRID_ITEMS = [
  {
    icon: '💻',
    subIcon: '✏️',
    label: '制作简历',
    desc: '在线制作精美简历',
    color: 'coral',
    url: '/pages/templates/index'
  },
  {
    icon: '📋',
    subIcon: '✨',
    label: '简历样式',
    desc: '海量模板任你选',
    color: 'blue',
    url: '/pages/templates/index'
  },
  {
    icon: '📷',
    subIcon: '🎨',
    label: '证件照制作',
    desc: '一键生成证件照',
    color: 'green',
    url: '/pages/photo/index'
  },
  {
    icon: '📄',
    subIcon: '⭐',
    label: '免费模板',
    desc: '全部免费使用',
    color: 'purple',
    url: '/pages/free/index'
  }
]

const CARD_COLORS: Record<string, { bg: string; border: string; shadow: string }> = {
  coral: { bg: 'bg-coral-50', border: 'border-coral-100', shadow: '#FF6B4A' },
  blue: { bg: 'bg-blue-50', border: 'border-blue-100', shadow: '#2196F3' },
  green: { bg: 'bg-green-50', border: 'border-green-100', shadow: '#4CAF50' },
  purple: { bg: 'bg-purple-50', border: 'border-purple-100', shadow: '#673AB7' },
}

export default function IndexPage() {
  const { statusBarHeight } = Taro.getSystemInfoSync()
  const topPadding = statusBarHeight ? `padding-top: ${Math.max(statusBarHeight, 20)}px` : 'padding-top: 44px'

  const handleGridClick = (url: string, label: string) => {
    if (label === '免费模板') {
      Taro.redirectTo({ url })
      return
    }
    Taro.navigateTo({ url })
  }

  return (
    <View className='min-h-screen pb-20' style={topPadding}>
      {/* Dog Banner */}
      <View className='mx-3 mt-3'>
        <View
          className='rounded-3xl overflow-hidden relative'
          style='background: linear-gradient(135deg, #FF6B4A 0%, #FF9A8B 50%, #FFB8A8 100%);'
        >
          <View className='flex items-center px-6 py-5 relative z-10'>
            <View className='flex-1'>
              <Text className='text-white text-xl font-bold block leading-tight'>
                制作你的专属简历
              </Text>
              <Text className='text-white/80 text-xs mt-2 block leading-relaxed'>
                AI 智能优化 · 海量模板 · 轻松拿 offer
              </Text>
              <View
                className='inline-block mt-4 px-5 py-2 bg-white/25 text-white text-xs font-medium rounded-full'
                onClick={() => Taro.navigateTo({ url: '/pages/templates/index' })}
              >
                <Text>立即制作 ›</Text>
              </View>
            </View>
            <View className='relative ml-2'>
              <View className='w-24 h-24 bg-white/20 rounded-full flex items-center justify-center'>
                <Text className='text-5xl'>🐕</Text>
              </View>
              <View className='absolute -top-1 -right-1 w-8 h-8 bg-white/30 rounded-full flex items-center justify-center'>
                <Text className='text-lg'>✉️</Text>
              </View>
            </View>
          </View>
          {/* Decorative dots */}
          <View className='absolute top-2 right-16 flex gap-1'>
            <View className='w-2 h-2 rounded-full bg-white/20' />
            <View className='w-2 h-2 rounded-full bg-white/20' />
            <View className='w-2 h-2 rounded-full bg-white/20' />
          </View>
          <View className='absolute bottom-3 left-8 flex gap-1'>
            <View className='w-1.5 h-1.5 rounded-full bg-white/15' />
            <View className='w-1.5 h-1.5 rounded-full bg-white/15' />
          </View>
        </View>
      </View>

      {/* Feature Grid */}
      <View className='mx-3 mt-4'>
        <View className='flex flex-wrap' style='margin: -6px'>
          {GRID_ITEMS.map((item, idx) => {
            const colors = CARD_COLORS[item.color]
            return (
              <View
                key={idx}
                className='w-1/2'
                style='padding: 6px'
                onClick={() => handleGridClick(item.url, item.label)}
              >
                <View className='bg-white rounded-2xl p-4 shadow-card'>
                  <View className={`w-12 h-12 ${colors.bg} rounded-2xl flex items-center justify-center mb-3`}>
                    <Text className='text-2xl'>{item.icon}</Text>
                  </View>
                  <Text className='text-sm font-semibold text-gray-800 block mb-1'>
                    {item.label}
                  </Text>
                  <Text className='text-xs text-gray-400 block'>
                    {item.desc}
                  </Text>
                </View>
              </View>
            )
          })}
        </View>
      </View>

      <TabBar current='index' />
    </View>
  )
}
