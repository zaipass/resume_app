import Taro from '@tarojs/taro'

const RESUME_KEY = 'draft_resume'

export const saveLocalDraft = (resume: any) => {
  Taro.setStorageSync(RESUME_KEY, JSON.stringify(resume))
}

export const getLocalDraft = () => {
  try {
    const data = Taro.getStorageSync(RESUME_KEY)
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

export const clearLocalDraft = () => {
  Taro.removeStorageSync(RESUME_KEY)
}
