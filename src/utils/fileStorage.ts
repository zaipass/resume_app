import Taro from '@tarojs/taro'

export type FileCategory = 'avatar' | 'photo' | 'pdf'

export interface StoredFile {
  id: string
  category: FileCategory
  localPath: string
  name: string
  createdAt: number
  resumeId?: string
}

const FILE_INDEX_KEY = 'local_file_index'
const STORAGE_DIR = 'resume_app_files'

const getFs = () => Taro.getFileSystemManager()

export const getStorageRoot = (): string => {
  return `${Taro.env.USER_DATA_PATH}/${STORAGE_DIR}`
}

const readIndex = (): StoredFile[] => {
  try {
    const data = Taro.getStorageSync(FILE_INDEX_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

const writeIndex = (files: StoredFile[]) => {
  Taro.setStorageSync(FILE_INDEX_KEY, JSON.stringify(files))
}

const ensureStorageDir = (): Promise<void> => {
  const dir = getStorageRoot()
  return new Promise((resolve) => {
    getFs().access({
      path: dir,
      success: () => resolve(),
      fail: () => {
        getFs().mkdir({
          dirPath: dir,
          recursive: true,
          success: () => resolve(),
          fail: () => resolve(),
        })
      },
    })
  })
}

const guessExt = (path: string, fallback = 'jpg'): string => {
  const match = path.match(/\.([a-zA-Z0-9]+)(?:\?|$)/)
  return match?.[1]?.toLowerCase() || fallback
}

export const saveLocalFile = async (
  tempPath: string,
  category: FileCategory,
  options?: { name?: string; resumeId?: string; ext?: string },
): Promise<StoredFile> => {
  await ensureStorageDir()
  const id = `${category}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
  const ext = options?.ext || guessExt(tempPath)
  const localPath = `${getStorageRoot()}/${id}.${ext}`

  await new Promise<void>((resolve, reject) => {
    getFs().copyFile({
      srcPath: tempPath,
      destPath: localPath,
      success: () => resolve(),
      fail: (err) => reject(err),
    })
  })

  const file: StoredFile = {
    id,
    category,
    localPath,
    name: options?.name || id,
    createdAt: Date.now(),
    resumeId: options?.resumeId,
  }

  const index = readIndex()
  index.push(file)
  writeIndex(index)
  return file
}

export const getStoredFile = (id: string): StoredFile | undefined => {
  return readIndex().find((file) => file.id === id)
}

export const listStoredFiles = (category?: FileCategory): StoredFile[] => {
  const index = readIndex()
  return category ? index.filter((file) => file.category === category) : [...index]
}

export const resolveFileSrc = (idOrPath?: string): string => {
  if (!idOrPath) return ''
  if (
    idOrPath.startsWith('http') ||
    idOrPath.startsWith('wxfile://') ||
    idOrPath.startsWith('file://') ||
    idOrPath.startsWith('/')
  ) {
    return idOrPath
  }
  const stored = getStoredFile(idOrPath)
  return stored?.localPath || idOrPath
}

export const deleteStoredFile = async (id: string): Promise<void> => {
  const index = readIndex()
  const targetIdx = index.findIndex((file) => file.id === id)
  if (targetIdx === -1) return

  const [file] = index.splice(targetIdx, 1)
  try {
    getFs().unlinkSync(file.localPath)
  } catch {
    // ignore missing files
  }
  writeIndex(index)
}
