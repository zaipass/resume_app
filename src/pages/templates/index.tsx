import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { listTemplates } from '../../services/cloud'
import NavBar from '../../components/NavBar'
import type { ResumeTemplate } from '../../types/template'

function isColorThumbnail(val: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(val)
}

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
              className='w-template-card bg-white rounded-2xl overflow-hidden shadow-card'
              onClick={() => handleSelect(tpl)}
            >
              {isColorThumbnail(tpl.thumbnail) ? (
                <View
                  className='w-full h-48 flex items-center justify-center'
                  style={`background-color: ${tpl.thumbnail};`}
                >
                  <Text className='text-white text-lg font-bold'>{tpl.name}</Text>
                </View>
              ) : (
                <Image src={tpl.thumbnail} className='w-full h-48' mode='aspectFill' />
              )}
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
