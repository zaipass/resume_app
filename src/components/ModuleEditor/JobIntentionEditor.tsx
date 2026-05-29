import { View, Input } from '@tarojs/components'

interface Props {
  value: { position?: string; city?: string; salary?: string; jobType?: string }
  onChange: (value: Record<string, any>) => void
}

export default function JobIntentionEditor({ value, onChange }: Props) {
  const set = (k: string, v: string) => onChange({ ...value, [k]: v })
  return (
    <View className='p-4'>
      <Input className='border-b border-gray-100 py-2.5 text-sm mb-2' placeholder='期望职位' value={value.position || ''} onInput={e => set('position', e.detail.value)} />
      <Input className='border-b border-gray-100 py-2.5 text-sm mb-2' placeholder='工作城市' value={value.city || ''} onInput={e => set('city', e.detail.value)} />
      <Input className='border-b border-gray-100 py-2.5 text-sm mb-2' placeholder='期望薪资（如：10K-15K）' value={value.salary || ''} onInput={e => set('salary', e.detail.value)} />
      <Input className='border-b border-gray-100 py-2.5 text-sm mb-2' placeholder='工作性质（如：全职/实习）' value={value.jobType || ''} onInput={e => set('jobType', e.detail.value)} />
    </View>
  )
}
