import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect } from 'react'
import TabBar from '../../components/TabBar'

export default function SharePage() {
  const { statusBarHeight } = Taro.getSystemInfoSync()
  const topPad = Math.max(statusBarHeight || 20, 20)

  useEffect(() => {
    Taro.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    } as any)
  }, [])

  const handleShare = () => {
    (Taro as any).shareAppMessage({
      title: '求职简历在线制作 - AI智能优化，轻松拿offer',
      path: '/pages/index/index',
    })
  }

  return (
    <View className='min-h-screen pb-20' style={{ paddingTop: `${topPad}px` }}>
      {/* Header */}
      <View className='px-4 pt-4 pb-2'>
        <Text className='text-xl font-bold text-gray-800'>分享给好友</Text>
        <Text className='text-xs text-gray-400 mt-1'>分享小程序给小伙伴，一起制作精美简历</Text>
      </View>

      {/* Share Card Preview */}
      <View className='mx-3 mt-4'>
        <View className='bg-white rounded-3xl overflow-hidden shadow-card-lg'>
          {/* Card top - colored area */}
          <View className='h-32 flex items-center justify-center' style='background: linear-gradient(135deg, #FF6B4A 0%, #FF9A8B 100%);'>
            <Text className='text-white text-2xl font-bold'>求职简历在线制作</Text>
          </View>
          {/* Card body */}
          <View className='p-5'>
            <Text className='text-gray-800 text-base font-semibold mb-2'>
              求职简历在线制作
            </Text>
            <Text className='text-gray-400 text-sm leading-relaxed'>
              AI 智能优化简历内容 · 海量精美模板 · 证件照在线制作
              轻松帮你拿到心仪 offer！
            </Text>
            <View className='mt-4 flex items-center gap-2'>
              <View className='w-8 h-8 bg-coral-500 rounded-full flex items-center justify-center'>
                <Text className='text-white text-sm'>R</Text>
              </View>
              <Text className='text-xs text-gray-500'>简历大师 · 小程序</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Share Button */}
      <View className='mx-3 mt-6'>
        <View
          className='w-full py-3 bg-coral-500 text-white text-center rounded-full font-medium'
          style='box-shadow: 0 4px 12px rgba(255,107,74,0.3)'
          onClick={handleShare}
        >
          <Text>分享给微信好友</Text>
        </View>
      </View>

      <TabBar current='share' />
    </View>
  )
}
