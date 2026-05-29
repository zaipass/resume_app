import { View, Text, Input } from '@tarojs/components'

interface EducationItem {
  school: string; major: string; degree: string
  startDate: string; endDate: string; gpa?: string
}

interface Props {
  value: EducationItem[]
  onChange: (value: EducationItem[]) => void
}

export default function EducationEditor({ value, onChange }: Props) {
  const items = value || []
  const add = () => onChange([...items, { school: '', major: '', degree: '', startDate: '', endDate: '', gpa: '' }])
  const update = (idx: number, field: keyof EducationItem, val: string) => {
    const next = [...items]
    next[idx] = { ...next[idx], [field]: val }
    onChange(next)
  }
  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx))

  return (
    <View className='p-4'>
      {items.map((item, idx) => (
        <View key={idx} className='mb-4 p-3 bg-gray-50 rounded-lg'>
          <View className='flex justify-between mb-2'>
            <Text className='text-sm font-medium'>教育经历 {idx + 1}</Text>
            <Text className='text-xs text-red-400 font-medium' onClick={() => remove(idx)}>删除</Text>
          </View>
          <Input className='border-b border-gray-100 py-2.5 text-sm mb-2' placeholder='学校名称' value={item.school} onInput={e => update(idx, 'school', e.detail.value)} />
          <Input className='border-b border-gray-100 py-2.5 text-sm mb-2' placeholder='学历（如：本科）' value={item.degree} onInput={e => update(idx, 'degree', e.detail.value)} />
          <Input className='border-b border-gray-100 py-2.5 text-sm mb-2' placeholder='专业' value={item.major} onInput={e => update(idx, 'major', e.detail.value)} />
          <View className='flex gap-3'>
            <Input className='flex-1 border-b border-gray-100 py-2.5 text-sm' placeholder='开始日期' value={item.startDate} onInput={e => update(idx, 'startDate', e.detail.value)} />
            <Input className='flex-1 border-b border-gray-100 py-2.5 text-sm' placeholder='结束日期' value={item.endDate} onInput={e => update(idx, 'endDate', e.detail.value)} />
          </View>
          <Input className='border-b border-gray-100 py-2.5 text-sm mt-2' placeholder='GPA（选填）' value={item.gpa || ''} onInput={e => update(idx, 'gpa', e.detail.value)} />
        </View>
      ))}
      <View className='py-3 border border-dashed border-coral-200 rounded-lg text-center' onClick={add}>
        <Text className='text-coral-400 text-sm'>+ 添加教育经历</Text>
      </View>
    </View>
  )
}
