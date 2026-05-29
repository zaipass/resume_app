export interface TemplateConfig {
  primaryColor: string
  fontFamily: string
  layout: 'single-column' | 'two-column'
  spacing: number
  fontSize: number
}

export interface ResumeTemplate {
  _id: string
  name: string
  thumbnail: string
  config: TemplateConfig
  sortOrder: number
  isActive: boolean
}
