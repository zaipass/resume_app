export type TemplateVisualStyle =
  | 'left-sidebar'
  | 'top-band-sidebar'
  | 'timeline'
  | 'minimal-frame'
  | 'split-header'
  | 'accent-card'

export interface TemplateConfig {
  primaryColor: string
  secondaryColor?: string
  sidebarColor?: string
  backgroundColor?: string
  textColor?: string
  fontFamily: string
  layout: 'single-column' | 'two-column'
  visualStyle?: TemplateVisualStyle
  photoShape?: 'square' | 'circle'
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
