import { View, Text, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { listResumes } from '../../services/cloud'
import EmptyState from '../../components/EmptyState'
import NavBar from '../../components/NavBar'
import type { Resume } from '../../types/resume'

export default function IndexPage() {
  const [resumes, setResumes] = useState<Resume[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadResumes()
  }, [])

  const loadResumes = async () => {
    try {
      const res = await listResumes()
      if (res.code === 0 && res.data) {
        setResumes(res.data as Resume[])
      }
    } catch (e) {
      // Cloud not initialized in dev mode, silently ignore
    }
    setLoading(false)
  }

  const handleCreate = () => {
    Taro.navigateTo({ url: '/pages/templates/index' })
  }

  const handleOpenResume = (id: string) => {
    Taro.navigateTo({ url: `/pages/editor/index?id=${id}` })
  }

  return (
    <View className='min-h-screen bg-gray-100'>
      <NavBar title='求职简历在线制作' showBack={false} />

      <View className='bg-white mx-3 mt-4 p-6 rounded-lg'>
        <Text className='text-xl font-bold block mb-2'>欢迎使用</Text>
        <Text className='text-gray-500 text-sm block mb-4'>
          求职简历在线制作，轻松创建专业简历，支持丰富的模板和 AI 智能优化，助你拿到心仪 offer。
        </Text>
        <Button className='bg-blue-500 text-white rounded-full text-center py-2' onClick={handleCreate}>
          制作简历
        </Button>
      </View>

      <View className='mx-3 mt-4'>
        <Text className='text-base font-medium mb-3 block'>我的简历</Text>
        {resumes.length === 0 ? (
          <EmptyState text='暂无简历，立即创建一份吧' actionText='新建简历' onAction={handleCreate} />
        ) : (
          resumes.map((r) => (
            <View key={r._id} className='bg-white p-4 mb-2 rounded-lg flex items-center justify-between'
              onClick={() => handleOpenResume(r._id!)}>
              <View>
                <Text className='font-medium block'>{r.title}</Text>
                <Text className='text-gray-400 text-xs'>
                  {r.updatedAt ? new Date(r.updatedAt).toLocaleDateString() : ''} · {r.status === 'draft' ? '草稿' : '已生成'}
                </Text>
              </View>
              <Text className='text-blue-500 text-sm'>编辑</Text>
            </View>
          ))
        )}
      </View>
    </View>
  )
}
