// 模块类型枚举
export enum ModuleType {
  JobIntention = 'jobIntention',
  Education = 'education',
  CampusExperience = 'campusExperience',
  Internship = 'internship',
  WorkExperience = 'workExperience',
  ProjectExperience = 'projectExperience',
  Skills = 'skills',
  Awards = 'awards',
  Hobbies = 'hobbies',
  SelfEvaluation = 'selfEvaluation',
  Custom = 'custom',
}

// 模块元信息（用于 UI 展示和选择）
export const MODULE_META: Record<ModuleType, { label: string; icon: string }> = {
  [ModuleType.JobIntention]: { label: '求职意向', icon: 'target' },
  [ModuleType.Education]: { label: '教育经历', icon: 'education' },
  [ModuleType.CampusExperience]: { label: '在校经历', icon: 'school' },
  [ModuleType.Internship]: { label: '实习经历', icon: 'briefcase' },
  [ModuleType.WorkExperience]: { label: '工作经历', icon: 'work' },
  [ModuleType.ProjectExperience]: { label: '项目经历', icon: 'project' },
  [ModuleType.Skills]: { label: '技能特长', icon: 'skill' },
  [ModuleType.Awards]: { label: '奖项证书', icon: 'award' },
  [ModuleType.Hobbies]: { label: '兴趣爱好', icon: 'hobby' },
  [ModuleType.SelfEvaluation]: { label: '自我评价', icon: 'self' },
  [ModuleType.Custom]: { label: '自定义', icon: 'custom' },
}

// 基本信息
export interface BasicInfo {
  name: string
  gender: '男' | '女'
  age: number
  phone: string
  email: string
  location?: string
  photoUrl?: string
}

// 简历模块
export interface ResumeModule {
  type: ModuleType
  order: number
  title: string
  fields: Record<string, any> | any[]
  visible?: boolean  // 默认 true，false 表示在预览中隐藏
}

export interface CustomModuleEntry {
  fields: Record<string, string>
}

export interface CustomModuleFields {
  entries: CustomModuleEntry[]
}

// 模块颜色映射（用于 UI 多彩展示）
export const MODULE_COLORS: Record<ModuleType, 'purple' | 'blue' | 'green' | 'orange' | 'pink' | 'teal'> = {
  [ModuleType.JobIntention]: 'teal',
  [ModuleType.Education]: 'purple',
  [ModuleType.CampusExperience]: 'purple',
  [ModuleType.Internship]: 'blue',
  [ModuleType.WorkExperience]: 'blue',
  [ModuleType.ProjectExperience]: 'teal',
  [ModuleType.Skills]: 'green',
  [ModuleType.Awards]: 'orange',
  [ModuleType.Hobbies]: 'pink',
  [ModuleType.SelfEvaluation]: 'pink',
  [ModuleType.Custom]: 'teal',
}

// 模块 Emoji 图标
export const MODULE_EMOJI: Record<ModuleType, string> = {
  [ModuleType.JobIntention]: '🎯',
  [ModuleType.Education]: '🎓',
  [ModuleType.CampusExperience]: '🏫',
  [ModuleType.Internship]: '💼',
  [ModuleType.WorkExperience]: '🏢',
  [ModuleType.ProjectExperience]: '📋',
  [ModuleType.Skills]: '⚡',
  [ModuleType.Awards]: '🏆',
  [ModuleType.Hobbies]: '🎨',
  [ModuleType.SelfEvaluation]: '✍️',
  [ModuleType.Custom]: '📋',
}

// 简历
export interface Resume {
  _id?: string
  _openid?: string
  title: string
  templateId: string
  basicInfo: BasicInfo
  modules: ResumeModule[]
  status: 'draft' | 'generated'
  pdfFileId?: string
  createdAt?: number
  updatedAt?: number
}
