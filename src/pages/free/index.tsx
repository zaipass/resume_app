import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { listTemplates } from '../../services/cloud'
import TabBar from '../../components/TabBar'
import TemplateThumbnail from '../../components/TemplateThumbnail'
import type { ResumeTemplate } from '../../types/template'

export default function FreePage() {
  const { statusBarHeight } = Taro.getSystemInfoSync()
  const topPad = Math.max(statusBarHeight || 20, 20)
  const [templates, setTemplates] = useState<ResumeTemplate[]>([])

  useEffect(() => {
    loadTemplates()
  }, [])

  const loadTemplates = async () => {
    try {
      const res = await listTemplates()
      if (res.code === 0 && res.data) {
        setTemplates(res.data as ResumeTemplate[])
      }
    } catch (e) {
      // Cloud not available in dev mode
    }
  }

  const handleSelect = (tpl: ResumeTemplate) => {
    Taro.navigateTo({ url: `/pages/editor/index?templateId=${tpl._id}` })
  }

  return (
    <View className='min-h-screen pb-20' style={{ paddingTop: `${topPad}px` }}>
      {/* Header */}
      <View className='px-4 pt-4 pb-2'>
        <Text className='text-xl font-bold text-gray-800'>免费模板</Text>
        <Text className='text-xs text-gray-400 mt-1'>全部免费使用，轻松打造专业简历</Text>
      </View>

      {/* Template grid */}
      <View className='px-3'>
        <View className='flex flex-wrap justify-between gap-y-3'>
          {templates.map((tpl) => (
            <View
              key={tpl._id}
              className='w-template-card bg-white rounded-lg overflow-hidden shadow-card'
              onClick={() => handleSelect(tpl)}
            >
              <TemplateThumbnail template={tpl} />
              <View className='p-3'>
                <Text className='text-sm font-medium text-gray-800'>{tpl.name}</Text>
                <View className='flex items-center mt-1'>
                  <View className='bg-coral-50 rounded-full px-2 py-0.5'>
                    <Text className='text-coral-500 text-xs'>免费</Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      <TabBar current='free' />
    </View>
  )
}
