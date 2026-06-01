import Taro from '@tarojs/taro'
import type {
  AiOptimizeParams,
  CloudCallResult,
  GeneratePDFParams,
  ProcessPhotoParams,
} from '../../types/cloud'
import {
  resolveFileSrc,
  saveLocalFile,
} from '../../utils/fileStorage'
import { getResumeLocal } from './resumeStore'

const SIZE_MAP = {
  'one-inch': { width: 295, height: 413 },
  'two-inch': { width: 413, height: 579 },
} as const

const BG_COLOR_MAP = {
  white: '#FFFFFF',
  blue: '#438EDB',
  red: '#FF0000',
} as const

export const aiOptimizeLocal = (
  params: AiOptimizeParams,
): CloudCallResult<string> => {
  const text = params.text?.trim()
  if (!text) return { code: -1, message: '文本不能为空' }
  return {
    code: -1,
    message: '本地模式暂不支持 AI 优化，请手动编辑内容',
  }
}

export const generatePDFLocal = async (
  params: GeneratePDFParams,
): Promise<CloudCallResult<{ fileID: string }>> => {
  const { resumeId } = params
  if (!resumeId) return { code: -1, message: '缺少 resumeId' }

  const resumeRes = getResumeLocal(resumeId)
  if (resumeRes.code !== 0 || !resumeRes.data) {
    return { code: -1, message: resumeRes.message || '简历不存在' }
  }

  return {
    code: -1,
    message: '本地模式暂不支持 PDF 生成，请使用预览截图或后续接入服务端导出',
  }
}

const drawCoverImage = (
  ctx: CanvasRenderingContext2D,
  image: CanvasImageSource,
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number,
) => {
  const scale = Math.max(targetWidth / sourceWidth, targetHeight / sourceHeight)
  const drawWidth = sourceWidth * scale
  const drawHeight = sourceHeight * scale
  const offsetX = (targetWidth - drawWidth) / 2
  const offsetY = (targetHeight - drawHeight) / 2
  ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight)
}

export const processPhotoLocal = async (
  params: ProcessPhotoParams,
): Promise<CloudCallResult<{ fileID: string }>> => {
  const { fileID, size, bgColor } = params
  if (!fileID) return { code: -1, message: '缺少图片文件' }

  const srcPath = resolveFileSrc(fileID)
  if (!srcPath) return { code: -1, message: '图片不存在' }

  const dimensions = SIZE_MAP[size] || SIZE_MAP['one-inch']
  const background = BG_COLOR_MAP[bgColor] || BG_COLOR_MAP.white

  try {
    const imageInfo = await Taro.getImageInfo({ src: srcPath })
    const canvas = Taro.createOffscreenCanvas({
      type: '2d',
      width: dimensions.width,
      height: dimensions.height,
    })
    const ctx = canvas.getContext('2d')
    if (!ctx) return { code: -1, message: '画布初始化失败' }

    ctx.fillStyle = background
    ctx.fillRect(0, 0, dimensions.width, dimensions.height)

    const image = canvas.createImage()
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve()
      image.onerror = () => reject(new Error('图片加载失败'))
      image.src = srcPath
    })

    drawCoverImage(
      ctx,
      image,
      imageInfo.width,
      imageInfo.height,
      dimensions.width,
      dimensions.height,
    )

    const temp = await Taro.canvasToTempFilePath({
      canvas,
      fileType: 'jpg',
      quality: 0.95,
      destWidth: dimensions.width,
      destHeight: dimensions.height,
    })

    const saved = await saveLocalFile(temp.tempFilePath, 'photo', {
      name: `证件照-${size}`,
      ext: 'jpg',
    })

    return { code: 0, data: { fileID: saved.id }, message: '处理成功' }
  } catch (err) {
    console.error('[processPhotoLocal]', err)
    return { code: -1, message: '证件照处理失败' }
  }
}
