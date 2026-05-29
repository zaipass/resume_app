import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { aiOptimize } from '../../services/cloud'

interface AIOptimizeButtonProps {
  text: string
  moduleType: string
  fieldName: string
  onOptimized: (optimizedText: string) => void
}

export default function AIOptimizeButton({ text, moduleType, fieldName, onOptimized }: AIOptimizeButtonProps) {
  const handleAI = async () => {
    if (!text || !text.trim()) {
      Taro.showToast({ title: '请先输入内容', icon: 'none' })
      return
    }
    Taro.showLoading({ title: 'AI 优化中...' })
    try {
      const res = await aiOptimize({ text, moduleType, fieldName })
      Taro.hideLoading()
      if (res.code === 0 && res.data) {
        onOptimized(res.data as string)
        Taro.showToast({ title: '优化完成', icon: 'success' })
      } else {
        Taro.showToast({ title: '优化失败，请重试', icon: 'none' })
      }
    } catch (e) {
      Taro.hideLoading()
      Taro.showToast({ title: 'AI 服务暂不可用', icon: 'none' })
    }
  }

  return (
    <View className='ml-2 px-2.5 py-1 rounded-full'
      style='background: linear-gradient(135deg, #A855F7, #C084FC); box-shadow: 0 2px 8px rgba(168,85,247,0.25)'
      onClick={handleAI}>
      <Text className='text-xs text-white'>AI优化</Text>
    </View>
  )
}
