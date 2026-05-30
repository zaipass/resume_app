import { View, Text, Input, Button, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { saveResume, getResume } from '../../services/cloud'
import { saveLocalDraft, getLocalDraft, clearLocalDraft } from '../../utils/storage'
import NavBar from '../../components/NavBar'
import ModuleSelector from '../../components/ModuleSelector'
import type { Resume, BasicInfo, ResumeModule } from '../../types/resume'
import { ModuleType, MODULE_META } from '../../types/resume'

import JobIntentionEditor from '../../components/ModuleEditor/JobIntentionEditor'
import EducationEditor from '../../components/ModuleEditor/EducationEditor'
import CampusExperienceEditor from '../../components/ModuleEditor/CampusExperienceEditor'
import InternshipEditor from '../../components/ModuleEditor/InternshipEditor'
import WorkExperienceEditor from '../../components/ModuleEditor/WorkExperienceEditor'
import ProjectExperienceEditor from '../../components/ModuleEditor/ProjectExperienceEditor'
import SkillsEditor from '../../components/ModuleEditor/SkillsEditor'
import AwardsEditor from '../../components/ModuleEditor/AwardsEditor'
import HobbiesEditor from '../../components/ModuleEditor/HobbiesEditor'
import SelfEvaluationEditor from '../../components/ModuleEditor/SelfEvaluationEditor'
import ResumeRenderer from '../../components/ResumeRenderer'

const emptyBasicInfo: BasicInfo = {
  name: '', gender: '男', age: 0, phone: '', email: '', location: '', photoUrl: ''
}

const EDITOR_MAP: Record<string, React.ComponentType<any>> = {
  [ModuleType.JobIntention]: JobIntentionEditor,
  [ModuleType.Education]: EducationEditor,
  [ModuleType.CampusExperience]: CampusExperienceEditor,
  [ModuleType.Internship]: InternshipEditor,
  [ModuleType.WorkExperience]: WorkExperienceEditor,
  [ModuleType.ProjectExperience]: ProjectExperienceEditor,
  [ModuleType.Skills]: SkillsEditor,
  [ModuleType.Awards]: AwardsEditor,
  [ModuleType.Hobbies]: HobbiesEditor,
  [ModuleType.SelfEvaluation]: SelfEvaluationEditor,
}

export default function EditorPage() {
  const router = useRouter()
  const { templateId, id } = router.params

  const [resume, setResume] = useState<Resume>({
    title: '我的简历',
    templateId: templateId || 'default',
    basicInfo: { ...emptyBasicInfo },
    modules: [],
    status: 'draft',
  })
  const [showModuleSelector, setShowModuleSelector] = useState(false)
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit')

  // Load existing resume or draft
  useEffect(() => {
    if (id) {
      getResume(id).then(res => {
        if (res.code === 0 && res.data) setResume(res.data as Resume)
      })
    } else {
      const draft = getLocalDraft()
      if (draft) {
        try {
          setResume(draft)
        } catch (e) {}
      }
    }
  }, [])

  // Auto-save draft
  useEffect(() => {
    const timer = setTimeout(() => saveLocalDraft(resume), 2000)
    return () => clearTimeout(timer)
  }, [resume])

  const updateBasicInfo = (field: keyof BasicInfo, value: any) => {
    setResume(prev => ({ ...prev, basicInfo: { ...prev.basicInfo, [field]: value } }))
  }

  const addModule = (type: ModuleType) => {
    const meta = MODULE_META[type]
    const newModule: ResumeModule = {
      type,
      title: meta.label,
      order: resume.modules.length,
      fields: type === ModuleType.SelfEvaluation || type === ModuleType.JobIntention ? {} : [],
      visible: true,
    }
    setResume(prev => ({ ...prev, modules: [...prev.modules, newModule] }))
    setShowModuleSelector(false)
  }

  const removeModule = (idx: number) => {
    setResume(prev => ({
      ...prev,
      modules: prev.modules.filter((_, i) => i !== idx).map((m, i) => ({ ...m, order: i }))
    }))
  }

  const updateModuleFields = (idx: number, fields: Record<string, any>) => {
    setResume(prev => {
      const modules = [...prev.modules]
      modules[idx] = { ...modules[idx], fields }
      return { ...prev, modules }
    })
  }

  const moveModule = (idx: number, direction: 'up' | 'down') => {
    if (direction === 'up' && idx === 0) return
    if (direction === 'down' && idx === resume.modules.length - 1) return
    const target = direction === 'up' ? idx - 1 : idx + 1
    setResume(prev => {
      const modules = [...prev.modules];
      [modules[idx], modules[target]] = [modules[target], modules[idx]]
      return { ...prev, modules: modules.map((m, i) => ({ ...m, order: i })) }
    })
  }

  const toggleModuleVisibility = (idx: number) => {
    setResume(prev => {
      const modules = [...prev.modules]
      modules[idx] = { ...modules[idx], visible: modules[idx].visible !== false ? false : true }
      return { ...prev, modules }
    })
  }

  const handleSave = async () => {
    Taro.showLoading({ title: '保存中...' })
    try {
      const res = await saveResume(resume)
      Taro.hideLoading()
      if (res.code === 0) {
        clearLocalDraft()
        Taro.showToast({ title: '保存成功', icon: 'success' })
      } else {
        Taro.showToast({ title: res.message || '保存失败', icon: 'none' })
      }
    } catch (e) {
      Taro.hideLoading()
      Taro.showToast({ title: '保存失败，请稍后重试', icon: 'none' })
    }
  }

  const handlePreview = () => {
    saveLocalDraft(resume)
    Taro.navigateTo({ url: '/pages/preview/index' })
  }

  const handlePickPhoto = () => {
    Taro.navigateTo({ url: '/pages/photo/index' })
  }

  const sortedModules = [...resume.modules].sort((a, b) => a.order - b.order)

  return (
    <View className='min-h-screen pb-24'>
      <NavBar title='编辑简历' rightText='预览' onRightClick={handlePreview} />

      <View className='p-3'>
        {/* Edit / Preview Tabs */}
        <View className='flex bg-gray-100 rounded-xl p-1 mb-4'>
          <View
            className={`flex-1 text-center py-2 text-sm font-medium rounded-lg ${activeTab === 'edit' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'}`}
            onClick={() => setActiveTab('edit')}
          >
            编辑
          </View>
          <View
            className={`flex-1 text-center py-2 text-sm font-medium rounded-lg ${activeTab === 'preview' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'}`}
            onClick={() => setActiveTab('preview')}
          >
            预览
          </View>
        </View>

        {activeTab === 'edit' && (
          <>
            {/* Title */}
            <View className='bg-white rounded-2xl p-4 mb-3 shadow-card'>
              <Input className='text-lg font-bold text-center text-gray-800' value={resume.title} placeholder='简历标题'
                onInput={e => setResume(prev => ({ ...prev, title: e.detail.value }))} />
            </View>

            {/* Basic Info */}
            <View className='bg-white rounded-2xl mb-3 overflow-hidden shadow-card'>
              <Text className='block px-4 py-3 font-semibold text-gray-800'>基本信息</Text>

              <View className='flex justify-center py-4' onClick={handlePickPhoto}>
                {resume.basicInfo.photoUrl ? (
                  <Image src={resume.basicInfo.photoUrl} className='w-20 h-24 rounded-lg' mode='aspectFill' />
                ) : (
                  <View className='w-20 h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center'>
                    <Text className='text-gray-500 text-xs'>添加证件照</Text>
                  </View>
                )}
              </View>

              <View className='border-b border-gray-100'>
                <Input className='px-4 py-4 text-sm' placeholder='姓名 *' value={resume.basicInfo.name}
                  onInput={e => updateBasicInfo('name', e.detail.value)} />
              </View>
              <View className='flex border-b border-gray-100'>
                <View className='flex-1 px-4 py-4'>
                  <Text className='text-sm text-gray-500'>性别 *</Text>
                </View>
                <View className='flex items-center pr-4 gap-6'>
                  <View className='flex items-center' onClick={() => updateBasicInfo('gender', '男')}>
                    <View className={`w-5 h-5 rounded-full border-2 mr-2 flex items-center justify-center ${resume.basicInfo.gender === '男' ? 'border-coral-500' : 'border-gray-300'}`}>
                      {resume.basicInfo.gender === '男' && <View className='w-3 h-3 rounded-full bg-coral-500' />}
                    </View>
                    <Text className='text-sm'>男</Text>
                  </View>
                  <View className='flex items-center' onClick={() => updateBasicInfo('gender', '女')}>
                    <View className={`w-5 h-5 rounded-full border-2 mr-2 flex items-center justify-center ${resume.basicInfo.gender === '女' ? 'border-coral-500' : 'border-gray-300'}`}>
                      {resume.basicInfo.gender === '女' && <View className='w-3 h-3 rounded-full bg-coral-500' />}
                    </View>
                    <Text className='text-sm'>女</Text>
                  </View>
                </View>
              </View>
              <View className='border-b border-gray-100'>
                <Input className='px-4 py-4 text-sm' placeholder='年龄 *' type='number' value={String(resume.basicInfo.age || '')}
                  onInput={e => updateBasicInfo('age', parseInt(e.detail.value) || 0)} />
              </View>
              <View className='border-b border-gray-100'>
                <Input className='px-4 py-4 text-sm' placeholder='联系方式 *' type='phone' value={resume.basicInfo.phone}
                  onInput={e => updateBasicInfo('phone', e.detail.value)} />
              </View>
              <View className='border-b border-gray-100'>
                <Input className='px-4 py-4 text-sm' placeholder='邮箱 *' value={resume.basicInfo.email}
                  onInput={e => updateBasicInfo('email', e.detail.value)} />
              </View>
              <View>
                <Input className='px-4 py-4 text-sm' placeholder='现居城市（选填）' value={resume.basicInfo.location || ''}
                  onInput={e => updateBasicInfo('location', e.detail.value)} />
              </View>
            </View>

            {/* Module list */}
            <View className='mb-3'>
              <View className='flex items-center justify-between px-1 mb-3'>
                <Text className='font-semibold text-gray-800'>模块管理</Text>
              </View>
              {sortedModules.map((mod, idx) => {
                const EditorComponent = EDITOR_MAP[mod.type]
                return (
                  <View key={`${mod.type}-${idx}`} className={`bg-white rounded-2xl mb-3 overflow-hidden shadow-card ${mod.visible === false ? 'opacity-50' : ''}`}>
                    <View className='flex items-center justify-between px-4 py-3 text-gray-600'>
                      <Text className='text-sm font-medium'>{mod.title}</Text>
                      <View className='flex gap-3'>
                        <Text className='text-xs text-gray-400 px-1' onClick={() => moveModule(idx, 'up')}>↑</Text>
                        <Text className='text-xs text-gray-400 px-1' onClick={() => moveModule(idx, 'down')}>↓</Text>
                        <Text className={`text-xs px-1 ${mod.visible !== false ? 'text-gray-400' : 'text-gray-300'}`}
                          onClick={() => toggleModuleVisibility(idx)}>
                          {mod.visible !== false ? '👁' : '👁‍🗨'}
                        </Text>
                        <Text className='text-xs text-red-400 px-1' onClick={() => removeModule(idx)}>×</Text>
                      </View>
                    </View>
                    {EditorComponent && (
                      <EditorComponent
                        value={mod.fields}
                        onChange={(fields: any) => updateModuleFields(idx, fields)}
                      />
                    )}
                  </View>
                )
              })}
            </View>

            {/* Add module button */}
            <View className='py-4 border-2 border-dashed border-gray-300 rounded-2xl text-center'
              onClick={() => setShowModuleSelector(true)}>
              <Text className='text-gray-500 font-medium text-sm'>+ 添加模块</Text>
            </View>
          </>
        )}

        {activeTab === 'preview' && (
          <ResumeRenderer resume={resume} />
        )}
      </View>

      {/* Bottom bar */}
      <View className='fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-3 flex gap-3'>
        <View className='flex-1 border border-coral-200 text-coral-500 rounded-full py-3 text-center font-medium text-sm'
          onClick={handleSave}>
          <Text>保存草稿</Text>
        </View>
        <View className='flex-1 text-white rounded-full py-3 text-center font-medium text-sm bg-coral-500'
          style='box-shadow: 0 4px 12px rgba(255,107,74,0.3)'
          onClick={handlePreview}>
          <Text>预览简历</Text>
        </View>
      </View>

      <ModuleSelector
        visible={showModuleSelector}
        existingTypes={resume.modules.map(m => m.type)}
        onSelect={addModule}
        onClose={() => setShowModuleSelector(false)}
      />
    </View>
  )
}
