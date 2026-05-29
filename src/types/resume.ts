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
  fields: Record<string, any>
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
