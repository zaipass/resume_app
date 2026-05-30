import { View, Text, Input } from '@tarojs/components'
import type { CustomModuleFields } from '../../types/resume'

interface Props {
  title: string
  value: CustomModuleFields
  onTitleChange: (value: string) => void
  onChange: (value: CustomModuleFields) => void
}

export default function CustomModuleEditor({ title, value, onTitleChange, onChange }: Props) {
  const entries = Array.isArray(value?.entries) ? value.entries : []

  const updateEntries = (nextEntries: CustomModuleFields['entries']) => {
    onChange({ ...value, entries: nextEntries })
  }

  const addEntry = () => {
    updateEntries([...entries, { fields: { 字段1: '' } }])
  }

  const removeEntry = (idx: number) => {
    updateEntries(entries.filter((_, i) => i !== idx))
  }

  const addField = (entryIdx: number) => {
    const next = [...entries]
    const currentFields = next[entryIdx]?.fields || {}
    const nextKey = `字段${Object.keys(currentFields).length + 1}`
    next[entryIdx] = {
      ...next[entryIdx],
      fields: { ...currentFields, [nextKey]: '' },
    }
    updateEntries(next)
  }

  const updateFieldName = (entryIdx: number, fieldIdx: number, nextName: string) => {
    const next = [...entries]
    const fieldEntries = Object.entries(next[entryIdx]?.fields || {})
    const normalizedName = nextName.trim()
    const rebuilt = fieldEntries.reduce<Record<string, string>>((result, [name, fieldValue], idx) => {
      result[idx === fieldIdx ? normalizedName : name] = fieldValue
      return result
    }, {})
    next[entryIdx] = { ...next[entryIdx], fields: rebuilt }
    updateEntries(next)
  }

  const updateFieldValue = (entryIdx: number, fieldName: string, nextValue: string) => {
    const next = [...entries]
    next[entryIdx] = {
      ...next[entryIdx],
      fields: { ...(next[entryIdx]?.fields || {}), [fieldName]: nextValue },
    }
    updateEntries(next)
  }

  const removeField = (entryIdx: number, fieldName: string) => {
    const next = [...entries]
    const rest = { ...(next[entryIdx]?.fields || {}) }
    delete rest[fieldName]
    next[entryIdx] = { ...next[entryIdx], fields: rest }
    updateEntries(next)
  }

  return (
    <View className='p-4'>
      <View className='mb-4'>
        <Text className='text-xs text-gray-500 block mb-2'>模块标题</Text>
        <Input
          className='border-b border-gray-100 py-3 text-sm'
          placeholder='如：证书证书、培训经历'
          value={title}
          onInput={e => onTitleChange(e.detail.value)}
        />
      </View>

      {entries.map((entry, entryIdx) => {
        const fields = Object.entries(entry.fields || {})
        return (
          <View key={entryIdx} className='mb-4 p-3 bg-gray-50 rounded-xl'>
            <View className='flex justify-between mb-2'>
              <Text className='text-sm font-medium'>条目 {entryIdx + 1}</Text>
              <Text className='text-xs text-red-400 font-medium' onClick={() => removeEntry(entryIdx)}>删除</Text>
            </View>

            {fields.length === 0 ? (
              <Text className='text-xs text-gray-400 block py-2'>暂无字段</Text>
            ) : fields.map(([fieldName, fieldValue], fieldIdx) => (
              <View key={`${fieldName}-${fieldIdx}`} className='flex gap-2 items-center mb-2'>
                <Input
                  className='flex-1 border-b border-gray-100 py-3 text-sm'
                  placeholder='字段名'
                  value={fieldName}
                  onInput={e => updateFieldName(entryIdx, fieldIdx, e.detail.value)}
                />
                <Input
                  className='flex-1 border-b border-gray-100 py-3 text-sm'
                  placeholder='字段值'
                  value={fieldValue}
                  onInput={e => updateFieldValue(entryIdx, fieldName, e.detail.value)}
                />
                <Text className='text-xs text-red-400 px-1' onClick={() => removeField(entryIdx, fieldName)}>×</Text>
              </View>
            ))}

            <View className='py-2 border border-dashed border-gray-300 rounded-xl text-center mt-2' onClick={() => addField(entryIdx)}>
              <Text className='text-gray-500 font-medium text-xs'>+ 添加字段</Text>
            </View>
          </View>
        )
      })}

      <View className='py-3 border border-dashed border-gray-300 rounded-2xl text-center' onClick={addEntry}>
        <Text className='text-gray-500 font-medium text-sm'>+ 添加条目</Text>
      </View>
    </View>
  )
}
