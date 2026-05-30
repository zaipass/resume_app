import Taro from '@tarojs/taro'
import type { CloudCallResult, AiOptimizeParams, GeneratePDFParams, ProcessPhotoParams } from '../types/cloud'
import type { ResumeTemplate } from '../types/template'
import { LOCAL_TEMPLATES, getLocalTemplateById } from '../data/templates'

const callFunction = async <T>(name: string, data: Record<string, any> = {}): Promise<CloudCallResult<T>> => {
  try {
    const res = await Taro.cloud.callFunction({ name, data })
    return res.result as CloudCallResult<T>
  } catch (err) {
    return { code: -1, message: '云函数调用失败' }
  }
}

// 简历 CRUD
export const saveResume = (resume: any) => callFunction('resumeCRUD', { action: 'save', resume })
export const getResume = (id: string) => callFunction('resumeCRUD', { action: 'get', id })
export const listResumes = () => callFunction('resumeCRUD', { action: 'list' })
export const deleteResume = (id: string) => callFunction('resumeCRUD', { action: 'delete', id })

// AI 优化
export const aiOptimize = (params: AiOptimizeParams) => callFunction<string>('aiOptimize', params)

// PDF 生成
export const generatePDF = (params: GeneratePDFParams) => callFunction<{ fileID: string }>('generatePDF', params)

// 证件照
export const processPhoto = (params: ProcessPhotoParams) => callFunction<{ fileID: string }>('processPhoto', params)

// 模板
const hydrateTemplate = (template: ResumeTemplate): ResumeTemplate => {
  const local = getLocalTemplateById(template._id)
  if (!local) return template

  return {
    ...template,
    ...local,
    config: {
      ...template.config,
      ...local.config,
    },
  }
}

export const listTemplates = async (): Promise<CloudCallResult<ResumeTemplate[]>> => {
  const res = await callFunction<ResumeTemplate[]>('resumeCRUD', { action: 'listTemplates' })
  if (res.code === 0 && res.data && res.data.length > 0) {
    const templateMap = new Map<string, ResumeTemplate>()
    res.data.forEach(template => templateMap.set(template._id, hydrateTemplate(template)))
    LOCAL_TEMPLATES.forEach(template => templateMap.set(template._id, template))

    return {
      ...res,
      data: Array.from(templateMap.values()).sort((a, b) => a.sortOrder - b.sortOrder),
    }
  }
  return { code: 0, data: LOCAL_TEMPLATES, message: '本地数据' }
}

export const getTemplateById = async (id: string): Promise<CloudCallResult<ResumeTemplate>> => {
  if (!id) return { code: -1, message: '缺少模板 ID' }
  const res = await callFunction<ResumeTemplate>('resumeCRUD', { action: 'getTemplate', id })
  if (res.code === 0 && res.data) {
    return { ...res, data: hydrateTemplate(res.data) }
  }
  const local = getLocalTemplateById(id)
  if (local) return { code: 0, data: local, message: '本地数据' }
  return { code: -1, message: '模板不存在' }
}
