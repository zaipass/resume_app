import { View, Text, Textarea } from '@tarojs/components'
import AIOptimizeButton from '../AIOptimizeButton'

interface Props {
  value: { content?: string }
  onChange: (value: Record<string, any>) => void
}

export default function SelfEvaluationEditor({ value, onChange }: Props) {
  const content = value?.content || ''
  const setContent = (v: string) => onChange({ ...value, content: v })

  return (
    <View className='p-4'>
      <View className='flex items-center justify-between mb-2'>
        <Text className='text-sm font-medium'>自我评价</Text>
        <AIOptimizeButton text={content} moduleType='selfEvaluation' fieldName='content' onOptimized={setContent} />
      </View>
      <Textarea
        className='w-full h-32 p-3 bg-gray-50 rounded-lg text-sm'
        value={content}
        placeholder='请描述你的个人优势、职业素养等...'
        onInput={(e) => setContent(e.detail.value)}
      />
    </View>
  )
}
