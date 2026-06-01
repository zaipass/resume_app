import { View, Text, Input, Textarea, Picker } from '@tarojs/components'
import AIOptimizeButton from '../AIOptimizeButton'

interface CampusItem {
  org: string; role: string; startDate: string; endDate: string; description: string
}

interface Props {
  value: CampusItem[]
  onChange: (value: CampusItem[]) => void
}

export default function CampusExperienceEditor({ value, onChange }: Props) {
  const items = value || []
  const add = () => onChange([...items, { org: '', role: '', startDate: '', endDate: '', description: '' }])
  const update = (idx: number, field: keyof CampusItem, val: string) => {
    const next = [...items]
    next[idx] = { ...next[idx], [field]: val }
    onChange(next)
  }
  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx))

  return (
    <View className='p-4'>
      {items.map((item, idx) => (
        <View key={idx} className='mb-4 p-3 bg-gray-50 rounded-xl'>
          <View className='flex justify-between mb-2'>
            <Text className='text-sm font-medium'>在校经历 {idx + 1}</Text>
            <Text className='text-xs text-red-400 font-medium' onClick={() => remove(idx)}>删除</Text>
          </View>
          <Input className='border-b border-gray-100 py-3 text-sm mb-2' placeholder='组织/社团名称' value={item.org} onInput={e => update(idx, 'org', e.detail.value)} />
          <Input className='border-b border-gray-100 py-3 text-sm mb-2' placeholder='担任职务' value={item.role} onInput={e => update(idx, 'role', e.detail.value)} />
          <View className='flex gap-3 mb-2'>
            <Picker mode='date' fields='month' value={item.startDate || ''} onChange={e => update(idx, 'startDate', e.detail.value)}>
              <View className='flex-1 border-b border-gray-100 py-3 text-sm'>
                <Text className={item.startDate ? '' : 'text-gray-400'}>
                  {item.startDate || '开始日期'}
                </Text>
              </View>
            </Picker>
            <Picker mode='date' fields='month' value={item.endDate || ''} onChange={e => update(idx, 'endDate', e.detail.value)}>
              <View className='flex-1 border-b border-gray-100 py-3 text-sm'>
                <Text className={item.endDate ? '' : 'text-gray-400'}>
                  {item.endDate || '结束日期'}
                </Text>
              </View>
            </Picker>
          </View>
          <View className='flex items-center justify-between mb-1'>
            <Text className='text-xs text-gray-500'>经历描述</Text>
            <AIOptimizeButton text={item.description} moduleType='campusExperience' fieldName='description' onOptimized={(v) => update(idx, 'description', v)} />
          </View>
          <Textarea className='w-full h-24 p-3 bg-gray-50 rounded-xl text-sm mt-1' placeholder='描述在校经历' value={item.description} onInput={e => update(idx, 'description', e.detail.value)} />
        </View>
      ))}
      <View className='py-3 border border-dashed border-gray-300 rounded-2xl text-center' onClick={add}>
        <Text className='text-gray-500 font-medium text-sm'>+ 添加在校经历</Text>
      </View>
    </View>
  )
}
