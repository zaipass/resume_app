import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { listTemplates } from '../../services/cloud'
import NavBar from '../../components/NavBar'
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
    <View className='min-h-screen bg-gray-100'>
      <NavBar title='选择模板' />
      <View className='p-3'>
        <Text className='text-base font-medium block mb-3'>热门模板</Text>
        <View className='flex flex-wrap justify-between'>
          {templates.map((tpl) => (
            <View
              key={tpl._id}
              className='w-[48%] mb-3 bg-white rounded-lg overflow-hidden'
              onClick={() => handleSelect(tpl)}
            >
              <Image src={tpl.thumbnail} className='w-full h-48' mode='aspectFill' />
              <View className='p-2 flex items-center justify-between'>
                <Text className='text-sm'>{tpl.name}</Text>
                <View
                  className={`w-5 h-5 rounded-full border-2 ${
                    selectedId === tpl._id ? 'bg-blue-500 border-blue-500' : 'border-gray-300'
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
