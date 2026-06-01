import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { listResumes, deleteResume } from '../../services/cloud'
import { resolveFileSrc } from '../../utils/fileStorage'
import NavBar from '../../components/NavBar'
import EmptyState from '../../components/EmptyState'
import TabBar from '../../components/TabBar'
import type { Resume } from '../../types/resume'

export default function MinePage() {
  const [resumes, setResumes] = useState<Resume[]>([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const res = await listResumes()
      if (res.code === 0 && res.data) {
        setResumes(res.data as Resume[])
      }
    } catch (e) {
      // Cloud not initialized in dev
    }
  }

  const handleDelete = async (id: string) => {
    const result = await Taro.showModal({ title: '确认删除', content: '删除后无法恢复' })
    if (!result.confirm) return
    try {
      await deleteResume(id)
      loadData()
      Taro.showToast({ title: '已删除', icon: 'success' })
    } catch (e) {
      Taro.showToast({ title: '删除失败', icon: 'none' })
    }
  }

  const handleEdit = (id: string) => {
    Taro.navigateTo({ url: `/pages/editor/index?id=${id}` })
  }

  const handleCreate = () => {
    Taro.navigateTo({ url: '/pages/templates/index' })
  }

  return (
    <View className='min-h-screen pb-20'>
      <NavBar title='我的简历' showBack={false} rightText='新建' onRightClick={handleCreate} />

      {resumes.length === 0 ? (
        <EmptyState text='还没有简历' actionText='立即创建' onAction={handleCreate} />
      ) : (
        <View className='p-3'>
          {resumes.map((r) => (
            <View key={r._id} className='bg-white rounded-2xl p-4 mb-3 shadow-card'>
              <View className='flex items-center justify-between mb-2'>
                <Text className='font-medium text-gray-800'>{r.title}</Text>
                <Text className={`text-xs px-3 py-1 rounded-full ${
                  r.status === 'draft' ? 'bg-blue-50 text-blue-500' : 'bg-green-50 text-green-600'
                }`}>
                  {r.status === 'draft' ? '草稿' : '已生成'}
                </Text>
              </View>
              <Text className='text-xs text-gray-400 block mb-3'>
                更新于 {r.updatedAt ? new Date(r.updatedAt).toLocaleString() : ''}
              </Text>
              <View className='flex gap-4'>
                <Text className='text-gray-500 text-sm font-medium' onClick={() => handleEdit(r._id!)}>编辑</Text>
                {r.pdfFileId && (
                  <Text className='text-gray-500 text-sm font-medium'
                    onClick={async () => {
                      try {
                        Taro.openDocument({
                          filePath: resolveFileSrc(r.pdfFileId!),
                          fileType: 'pdf',
                        })
                      } catch (e) {
                        Taro.showToast({ title: '打开失败', icon: 'none' })
                      }
                    }}>
                    查看 PDF
                  </Text>
                )}
                <Text className='text-red-400 text-sm font-medium' onClick={() => handleDelete(r._id!)}>删除</Text>
              </View>
            </View>
          ))}
        </View>
      )}
      <TabBar current='mine' />
    </View>
  )
}
