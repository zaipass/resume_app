import { View, Text, Image, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { processPhoto } from '../../services/cloud'
import NavBar from '../../components/NavBar'

type Size = 'one-inch' | 'two-inch'
type BgColor = 'white' | 'blue' | 'red'

const sizeOptions = [
  { key: 'one-inch' as const, label: '一寸', desc: '295×413px' },
  { key: 'two-inch' as const, label: '二寸', desc: '413×579px' },
]

const bgOptions: { key: BgColor; label: string; className: string }[] = [
  { key: 'white', label: '白色', className: 'bg-white' },
  { key: 'blue', label: '蓝色', className: 'bg-blue-500' },
  { key: 'red', label: '红色', className: 'bg-red-500' },
]

export default function PhotoPage() {
  const [sourceFileID, setSourceFileID] = useState<string>('')
  const [sourceTempPath, setSourceTempPath] = useState<string>('')
  const [resultFileID, setResultFileID] = useState<string>('')
  const [selectedSize, setSelectedSize] = useState<Size>('one-inch')
  const [selectedBg, setSelectedBg] = useState<BgColor>('white')
  const [processing, setProcessing] = useState(false)

  const uploadAndSet = async (tempPath: string) => {
    try {
      Taro.showLoading({ title: '上传中...' })
      const uploadRes = await Taro.cloud.uploadFile({
        cloudPath: `photos/${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`,
        filePath: tempPath
      })
      setSourceFileID(uploadRes.fileID)
      setSourceTempPath(tempPath)
      Taro.hideLoading()
    } catch (e) {
      Taro.hideLoading()
      Taro.showToast({ title: '上传失败', icon: 'none' })
    }
  }

  const handleChooseImage = async () => {
    const res = await Taro.chooseImage({ count: 1, sizeType: ['original'], sourceType: ['album'] })
    await uploadAndSet(res.tempFilePaths[0])
  }

  const handleTakePhoto = async () => {
    const res = await Taro.chooseImage({ count: 1, sourceType: ['camera'] })
    await uploadAndSet(res.tempFilePaths[0])
  }

  const handleProcess = async () => {
    if (!sourceFileID) {
      Taro.showToast({ title: '请先选择照片', icon: 'none' })
      return
    }
    setProcessing(true)
    Taro.showLoading({ title: '正在生成证件照...' })
    try {
      const res = await processPhoto({
        fileID: sourceFileID,
        size: selectedSize,
        bgColor: selectedBg
      })
      Taro.hideLoading()
      if (res.code === 0 && res.data) {
        setResultFileID(res.data.fileID)
        Taro.showToast({ title: '生成成功', icon: 'success' })
      } else {
        Taro.showToast({ title: res.message || '处理失败', icon: 'none' })
      }
    } catch (e) {
      Taro.hideLoading()
      Taro.showToast({ title: '处理失败，请重试', icon: 'none' })
    } finally {
      setProcessing(false)
    }
  }

  const handleSave = async () => {
    if (!resultFileID) return
    try {
      const res = await Taro.cloud.downloadFile({ fileID: resultFileID })
      await Taro.saveImageToPhotosAlbum({ filePath: res.tempFilePath })
      Taro.showToast({ title: '已保存到相册', icon: 'success' })
    } catch (e) {
      Taro.showToast({ title: '保存失败', icon: 'none' })
    }
  }

  return (
    <View className='min-h-screen bg-gray-100'>
      <NavBar title='证件照制作' />

      <View className='p-4'>
        {/* Photo source */}
        {!sourceTempPath ? (
          <View className='w-full h-48 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center bg-white mb-3'>
            <Text className='text-gray-400 mb-4'>请选择或拍摄照片</Text>
            <View className='flex gap-4'>
              <Button className='bg-blue-500 text-white text-sm' onClick={handleChooseImage}>相册选取</Button>
              <Button className='bg-green-500 text-white text-sm' onClick={handleTakePhoto}>在线拍摄</Button>
            </View>
          </View>
        ) : (
          <View className='mb-4'>
            <Image src={sourceTempPath} className='w-full h-48 rounded-lg' mode='aspectFit' />
            <View className='flex justify-center gap-4 mt-2'>
              <Text className='text-blue-500 text-sm' onClick={handleChooseImage}>重新选择</Text>
              <Text className='text-blue-500 text-sm' onClick={handleTakePhoto}>重新拍摄</Text>
            </View>
          </View>
        )}

        {/* Size selection */}
        <View className='bg-white rounded-lg p-4 mb-3'>
          <Text className='font-medium mb-3 block'>选择尺寸</Text>
          <View className='flex gap-3'>
            {sizeOptions.map(opt => (
              <View key={opt.key}
                className={`flex-1 py-3 rounded border text-center ${selectedSize === opt.key ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}
                onClick={() => setSelectedSize(opt.key)}>
                <Text className='font-medium block'>{opt.label}</Text>
                <Text className='text-xs text-gray-400'>{opt.desc}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Background color */}
        <View className='bg-white rounded-lg p-4 mb-4'>
          <Text className='font-medium mb-3 block'>选择底色</Text>
          <View className='flex gap-3'>
            {bgOptions.map(opt => (
              <View key={opt.key}
                className={`flex-1 flex items-center gap-2 py-3 px-4 rounded border ${selectedBg === opt.key ? 'border-blue-500' : 'border-gray-200'}`}
                onClick={() => setSelectedBg(opt.key)}>
                <View className={`w-6 h-6 rounded-full border ${opt.className}`} />
                <Text className='text-sm'>{opt.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Generate button */}
        <Button className='w-full bg-blue-500 text-white rounded-full py-2 mb-4'
          loading={processing} onClick={handleProcess}>
          生成证件照
        </Button>

        {/* Result */}
        {resultFileID && (
          <View>
            <Image src={resultFileID} className='w-full h-64 rounded-lg' mode='aspectFit' />
            <View className='flex gap-3 mt-3'>
              <Button className='flex-1 bg-green-500 text-white rounded-full py-2' onClick={handleSave}>
                保存到相册
              </Button>
            </View>
          </View>
        )}
      </View>
    </View>
  )
}
