import Taro from '@tarojs/taro'
import type { CloudCallResult, AiOptimizeParams, GeneratePDFParams, ProcessPhotoParams } from '../types/cloud'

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
export const listTemplates = () => callFunction('resumeCRUD', { action: 'listTemplates' })
