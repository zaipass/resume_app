const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const API_KEY = process.env.PHOTO_API_KEY
const REMOVE_BG_URL = process.env.PHOTO_API_URL

const SIZE_MAP = {
  'one-inch': { width: 295, height: 413 },
  'two-inch': { width: 413, height: 579 },
}

const BG_COLOR_MAP = {
  white: { r: 255, g: 255, b: 255 },
  blue: { r: 67, g: 142, b: 219 },
  red: { r: 255, g: 0, b: 0 },
}

exports.main = async (event) => {
  const { fileID, size, bgColor } = event
  if (!fileID) return { code: -1, message: '缺少图片文件' }

  try {
    // 1. Download original image
    const downloadRes = await cloud.downloadFile({ fileID })
    const imageBuffer = downloadRes.fileContent

    // 2. Call AI background removal API
    let processedBuffer = imageBuffer
    if (API_KEY && REMOVE_BG_URL) {
      try {
        const removeBgRes = await cloud.openapi.cloudbase.request({
          url: REMOVE_BG_URL,
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${API_KEY}`,
            'Content-Type': 'application/json'
          },
          data: {
            image_file_b64: imageBuffer.toString('base64')
          },
          timeout: 30000
        })
        if (removeBgRes.data && removeBgRes.data.image) {
          processedBuffer = Buffer.from(removeBgRes.data.image, 'base64')
        }
      } catch (bgErr) {
        console.warn('Background removal failed, using original:', bgErr.message)
      }
    }

    // 3. Resize to target dimensions
    const dimensions = SIZE_MAP[size] || SIZE_MAP['one-inch']
    const bgRgb = BG_COLOR_MAP[bgColor] || BG_COLOR_MAP.white

    try {
      const sharp = require('sharp')
      processedBuffer = await sharp(processedBuffer)
        .resize(dimensions.width, dimensions.height, { fit: 'cover', position: 'center' })
        .flatten({ background: bgRgb })
        .jpeg({ quality: 95 })
        .toBuffer()
    } catch (sharpErr) {
      console.warn('Sharp processing failed:', sharpErr.message)
    }

    // 4. Upload result
    const uploadRes = await cloud.uploadFile({
      cloudPath: `photos/processed/${Date.now()}-${size}.jpg`,
      fileContent: processedBuffer
    })

    return { code: 0, data: { fileID: uploadRes.fileID }, message: '处理成功' }
  } catch (err) {
    console.error('processPhoto error:', err)
    return { code: -1, message: '证件照处理失败' }
  }
}
