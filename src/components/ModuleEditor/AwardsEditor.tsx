import { View, Text, Input, Picker } from '@tarojs/components'

interface AwardItem {
  name: string; date: string; issuer: string
}

interface Props {
  value: AwardItem[]
  onChange: (value: AwardItem[]) => void
}

export default function AwardsEditor({ value, onChange }: Props) {
  const items = value || []
  const add = () => onChange([...items, { name: '', date: '', issuer: '' }])
  const update = (idx: number, field: keyof AwardItem, val: string) => {
    const next = [...items]
    next[idx] = { ...next[idx], [field]: val }
    onChange(next)
  }
  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx))

  return (
    <View className='p-4'>
      {items.map((item, idx) => (
        <View key={idx} className='mb-3 p-3 bg-gray-50 rounded-xl'>
          <View className='flex justify-between mb-2'>
            <Text className='text-sm font-medium'>奖项 {idx + 1}</Text>
            <Text className='text-xs text-red-400 font-medium' onClick={() => remove(idx)}>删除</Text>
          </View>
          <Input className='border-b border-gray-100 py-3 text-sm mb-2' placeholder='奖项/证书名称' value={item.name} onInput={e => update(idx, 'name', e.detail.value)} />
          <Picker mode='date' fields='month' value={item.date || ''} onChange={e => update(idx, 'date', e.detail.value)}>
            <View className='border-b border-gray-100 py-3 text-sm mb-2'>
              <Text className={item.date ? '' : 'text-gray-400'}>
                {item.date || '获得时间'}
              </Text>
            </View>
          </Picker>
          <Input className='border-b border-gray-100 py-3 text-sm' placeholder='颁发机构' value={item.issuer} onInput={e => update(idx, 'issuer', e.detail.value)} />
        </View>
      ))}
      <View className='py-3 border border-dashed border-gray-300 rounded-2xl text-center' onClick={add}>
        <Text className='text-gray-500 font-medium text-sm'>+ 添加奖项</Text>
      </View>
    </View>
  )
}
