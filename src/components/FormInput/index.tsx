import { View, Text, Input } from '@tarojs/components'

interface FormInputProps {
  label: string
  required?: boolean
  value: string
  placeholder?: string
  type?: 'text' | 'number' | 'phone'
  onChange: (value: string) => void
  suffix?: React.ReactNode
}

export default function FormInput({ label, required, value, placeholder, type = 'text', onChange, suffix }: FormInputProps) {
  return (
    <View className='flex items-center px-4 py-3.5 bg-white border-b border-gray-100'>
      <View className='w-24 flex items-center'>
        {required && <Text className='text-red-500 mr-1'>*</Text>}
        <Text className='text-sm text-gray-500'>{label}</Text>
      </View>
      <Input
        className='flex-1 text-sm'
        value={value}
        placeholder={placeholder}
        type={type}
        onInput={(e) => onChange(e.detail.value)}
      />
      {suffix}
    </View>
  )
}
