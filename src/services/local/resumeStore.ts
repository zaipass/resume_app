import Taro from '@tarojs/taro'
import type { CloudCallResult } from '../../types/cloud'
import type { Resume } from '../../types/resume'

const RESUMES_KEY = 'local_resumes'

const readResumes = (): Resume[] => {
  try {
    const data = Taro.getStorageSync(RESUMES_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

const writeResumes = (resumes: Resume[]) => {
  Taro.setStorageSync(RESUMES_KEY, JSON.stringify(resumes))
}

export const saveResumeLocal = (resume: Resume): CloudCallResult<string> => {
  if (!resume) return { code: -1, message: '参数错误' }

  const resumes = readResumes()
  const now = Date.now()
  const nextResume = { ...resume }

  if (nextResume._id) {
    const idx = resumes.findIndex((item) => item._id === nextResume._id)
    if (idx >= 0) {
      resumes[idx] = { ...nextResume, updatedAt: now }
    } else {
      nextResume.createdAt = nextResume.createdAt || now
      nextResume.updatedAt = now
      resumes.push(nextResume)
    }
  } else {
    nextResume._id = `resume_${now}_${Math.random().toString(36).slice(2, 8)}`
    nextResume.createdAt = now
    nextResume.updatedAt = now
    resumes.push(nextResume)
  }

  writeResumes(resumes)
  return { code: 0, data: nextResume._id, message: '保存成功' }
}

export const getResumeLocal = (id: string): CloudCallResult<Resume> => {
  if (!id) return { code: -1, message: '缺少简历 ID' }
  const resume = readResumes().find((item) => item._id === id)
  if (!resume) return { code: -1, message: '简历不存在' }
  return { code: 0, data: resume, message: 'ok' }
}

export const listResumesLocal = (): CloudCallResult<Resume[]> => {
  const resumes = readResumes().sort(
    (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0),
  )
  return { code: 0, data: resumes, message: 'ok' }
}

export const deleteResumeLocal = (id: string): CloudCallResult => {
  if (!id) return { code: -1, message: '缺少简历 ID' }
  const resumes = readResumes()
  const next = resumes.filter((item) => item._id !== id)
  if (next.length === resumes.length) {
    return { code: -1, message: '简历不存在' }
  }
  writeResumes(next)
  return { code: 0, message: '删除成功' }
}
