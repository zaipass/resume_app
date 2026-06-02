import type {
  AiOptimizeParams,
  CloudCallResult,
  GeneratePDFParams,
  ProcessPhotoParams,
} from '../types/cloud'
import type { ResumeTemplate } from '../types/template'
import { LOCAL_TEMPLATES, getLocalTemplateById } from '../data/templates'
import {
  aiOptimizeLocal,
  generatePDFLocal,
  processPhotoLocal,
} from './local/functions'
import {
  deleteResumeLocal,
  getResumeLocal,
  listResumesLocal,
  saveResumeLocal,
} from './local/resumeStore'

// 简历 CRUD（本地存储）
export const saveResume = (resume: any) => saveResumeLocal(resume)
export const getResume = (id: string) => Promise.resolve(getResumeLocal(id))
export const listResumes = () => listResumesLocal()
export const deleteResume = (id: string) => deleteResumeLocal(id)

// AI 优化（本地模式暂不支持）
export const aiOptimize = (params: AiOptimizeParams) =>
  Promise.resolve(aiOptimizeLocal(params))

// PDF 生成（本地模式暂不支持）
export const generatePDF = (params: GeneratePDFParams) => generatePDFLocal(params)

// 证件照（本地 Canvas 处理）
export const processPhoto = (params: ProcessPhotoParams) =>
  processPhotoLocal(params)

// 模板（本地数据）
export const listTemplates = async (): Promise<
  CloudCallResult<ResumeTemplate[]>
> => {
  return {
    code: 0,
    data: [...LOCAL_TEMPLATES].sort((a, b) => a.sortOrder - b.sortOrder),
    message: '本地数据',
  }
}

// 本地文件索引
export { listStoredFiles, resolveFileSrc, saveLocalFile } from '../utils/fileStorage'

export const getTemplateById = async (
  id: string,
): Promise<CloudCallResult<ResumeTemplate>> => {
  if (!id) return { code: -1, message: '缺少模板 ID' }
  const local = getLocalTemplateById(id)
  if (local) return { code: 0, data: local, message: '本地数据' }
  return { code: -1, message: '模板不存在' }
}
