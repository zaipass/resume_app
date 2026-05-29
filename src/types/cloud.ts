export interface CloudCallResult<T = any> {
  code: number
  data?: T
  message: string
}

export interface AiOptimizeParams {
  text: string
  moduleType: string
  fieldName: string
}

export interface GeneratePDFParams {
  resumeId: string
}

export interface ProcessPhotoParams {
  fileID: string
  size: 'one-inch' | 'two-inch'
  bgColor: 'white' | 'blue' | 'red'
}
