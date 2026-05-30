import { View, Text, Input } from '@tarojs/components'

interface SkillItem {
  name: string; level: string
}

interface Props {
  value: SkillItem[]
  onChange: (value: SkillItem[]) => void
}

const LEVELS = ['入门', '熟练', '精通']

export default function SkillsEditor({ value, onChange }: Props) {
  const items = value || []
  const add = () => onChange([...items, { name: '', level: '熟练' }])
  const update = (idx: number, field: keyof SkillItem, val: string) => {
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
            <Text className='text-sm font-medium'>技能 {idx + 1}</Text>
            <Text className='text-xs text-red-400 font-medium' onClick={() => remove(idx)}>删除</Text>
          </View>
          <Input className='border-b border-gray-100 py-3 text-sm mb-2' placeholder='技能名称' value={item.name} onInput={e => update(idx, 'name', e.detail.value)} />
          <View className='flex gap-2 mt-2'>
            {LEVELS.map(level => (
              <View key={level}
                className={`px-3 py-1 rounded-full text-xs ${item.level === level ? 'text-white' : 'text-gray-500 bg-gray-100'}`}
                style={item.level === level ? { backgroundColor: level === '入门' ? '#9ca3af' : level === '熟练' ? '#3b82f6' : '#f59e0b' } : undefined}
                onClick={() => update(idx, 'level', level)}>
                <Text>{level}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}
      <View className='py-3 border border-dashed border-gray-300 rounded-2xl text-center' onClick={add}>
        <Text className='text-gray-500 font-medium text-sm'>+ 添加技能</Text>
      </View>
    </View>
  )
}
