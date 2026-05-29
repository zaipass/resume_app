import { View, Text, Input } from '@tarojs/components'

interface HobbyItem {
  name: string; description?: string
}

interface Props {
  value: HobbyItem[]
  onChange: (value: HobbyItem[]) => void
}

export default function HobbiesEditor({ value, onChange }: Props) {
  const items = value || []
  const add = () => onChange([...items, { name: '', description: '' }])
  const update = (idx: number, field: keyof HobbyItem, val: string) => {
    const next = [...items]
    next[idx] = { ...next[idx], [field]: val }
    onChange(next)
  }
  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx))

  return (
    <View className='p-4'>
      {items.map((item, idx) => (
        <View key={idx} className='mb-3 p-3 bg-gray-50 rounded-lg'>
          <View className='flex justify-between mb-2'>
            <Text className='text-sm font-medium'>兴趣 {idx + 1}</Text>
            <Text className='text-xs text-red-400 font-medium' onClick={() => remove(idx)}>删除</Text>
          </View>
          <Input className='border-b border-gray-100 py-2.5 text-sm mb-2' placeholder='兴趣名称' value={item.name} onInput={e => update(idx, 'name', e.detail.value)} />
          <Input className='border-b border-gray-100 py-2.5 text-sm' placeholder='描述（选填）' value={item.description || ''} onInput={e => update(idx, 'description', e.detail.value)} />
        </View>
      ))}
      <View className='py-3 border border-dashed border-coral-200 rounded-lg text-center' onClick={add}>
        <Text className='text-coral-400 text-sm'>+ 添加兴趣爱好</Text>
      </View>
    </View>
  )
}
