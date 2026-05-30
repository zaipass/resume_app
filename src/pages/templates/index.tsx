import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { listTemplates } from '../../services/cloud'
import NavBar from '../../components/NavBar'
import TemplateThumbnail from '../../components/TemplateThumbnail'
import type { ResumeTemplate } from '../../types/template'

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<ResumeTemplate[]>([])
  const [selectedId, setSelectedId] = useState<string>('')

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

  const handleSelect = (template: ResumeTemplate) => {
    setSelectedId(template._id)
    Taro.navigateTo({ url: `/pages/editor/index?templateId=${template._id}` })
  }

  return (
    <View className='min-h-screen'>
      <NavBar title='选择模板' />
      <View className='p-3'>
        <Text className='text-base font-semibold block mb-3 text-gray-800'>热门模板</Text>
        <View className='flex flex-wrap justify-between gap-y-3'>
          {templates.map((tpl) => (
            <View
              key={tpl._id}
              className='w-template-card bg-white rounded-lg overflow-hidden shadow-card'
              onClick={() => handleSelect(tpl)}
            >
              <TemplateThumbnail template={tpl} />
              <View className='p-3 flex items-center justify-between'>
                <Text className='text-sm text-gray-800'>{tpl.name}</Text>
                <View
                  className={`w-5 h-5 rounded-full border-2 ${
                    selectedId === tpl._id ? 'bg-coral-500 border-coral-500' : 'border-gray-200'
                  }`}
                />
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  )
}
