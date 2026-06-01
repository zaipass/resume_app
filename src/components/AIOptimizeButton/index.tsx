// AI 优化暂不支持本地模式，按钮已隐藏。待服务端接入后恢复。
// 恢复时需导入：import { View, Text } from '@tarojs/components'
//              import Taro from '@tarojs/taro'
//              import { aiOptimize } from '../../services/cloud'

interface AIOptimizeButtonProps {
  text: string
  moduleType: string
  fieldName: string
  onOptimized: (optimizedText: string) => void
}

export default function AIOptimizeButton(_props: AIOptimizeButtonProps) {
  return null;
}
