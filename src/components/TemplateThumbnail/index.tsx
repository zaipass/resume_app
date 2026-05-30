import { View, Text, Image } from '@tarojs/components'
import type { ResumeTemplate } from '../../types/template'

interface Props {
  template: ResumeTemplate
}

function isImageThumbnail(val: string): boolean {
  return /^https?:\/\//.test(val) || val.startsWith('cloud://') || val.startsWith('/')
}

function Lines({ color = '#D1D5DB', count = 3 }: { color?: string; count?: number }) {
  return (
    <View>
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          className='rounded-full mb-1'
          style={{
            height: index === 0 ? '5px' : '4px',
            width: index === count - 1 ? '68%' : '100%',
            backgroundColor: color,
          }}
        />
      ))}
    </View>
  )
}

function Section({ color, light = false }: { color: string; light?: boolean }) {
  return (
    <View className='mb-2'>
      <View className='rounded-full mb-1' style={{ width: '44%', height: '5px', backgroundColor: color }} />
      <Lines color={light ? 'rgba(255,255,255,0.45)' : '#D7DCE3'} count={3} />
    </View>
  )
}

export default function TemplateThumbnail({ template }: Props) {
  const config = template.config
  const primary = config.primaryColor || '#2F3746'
  const secondary = config.secondaryColor || '#E5E7EB'
  const sidebar = config.sidebarColor || primary
  const style = config.visualStyle || 'minimal-frame'

  if (isImageThumbnail(template.thumbnail)) {
    return <Image src={template.thumbnail} className='w-full h-48' mode='aspectFill' />
  }

  if (style === 'top-band-sidebar') {
    return (
      <View className='h-48 bg-white relative overflow-hidden' style={{ border: `1px solid ${secondary}` }}>
        <View className='h-12 px-4 py-3' style={{ backgroundColor: primary }}>
          <View className='ml-16'>
            <View className='h-2 rounded-full mb-2 bg-white' style={{ width: '62%' }} />
            <View className='h-1 rounded-full bg-white opacity-70' style={{ width: '42%' }} />
          </View>
        </View>
        <View className='absolute rounded-full border-4 border-white' style={{ top: '26px', left: '18px', width: '46px', height: '46px', backgroundColor: secondary }} />
        <View className='flex h-36'>
          <View className='px-3 pt-9' style={{ width: '32%', backgroundColor: sidebar }}>
            <Section color={primary} />
            <Section color={primary} />
          </View>
          <View className='flex-1 px-3 pt-4'>
            <Section color={primary} />
            <Section color={primary} />
            <Section color={primary} />
          </View>
        </View>
      </View>
    )
  }

  if (style === 'left-sidebar') {
    return (
      <View className='h-48 bg-white flex overflow-hidden' style={{ border: `1px solid ${secondary}` }}>
        <View className='px-3 py-4' style={{ width: '34%', backgroundColor: sidebar }}>
          <View className='rounded-full bg-white opacity-80 mx-auto mb-4' style={{ width: '40px', height: '40px' }} />
          <Section color='rgba(255,255,255,0.85)' light />
          <Section color='rgba(255,255,255,0.85)' light />
          <Section color='rgba(255,255,255,0.85)' light />
        </View>
        <View className='flex-1 px-4 py-4'>
          <View className='h-3 rounded-full mb-2' style={{ width: '74%', backgroundColor: primary }} />
          <View className='h-1 rounded-full mb-5' style={{ width: '48%', backgroundColor: '#9CA3AF' }} />
          <Section color={primary} />
          <Section color={primary} />
          <Section color={primary} />
        </View>
      </View>
    )
  }

  if (style === 'timeline') {
    return (
      <View className='h-48 bg-white px-5 py-4 overflow-hidden' style={{ border: `1px solid ${secondary}` }}>
        <View className='h-3 rounded-full mb-2' style={{ width: '64%', backgroundColor: primary }} />
        <View className='h-1 rounded-full mb-5' style={{ width: '42%', backgroundColor: '#9CA3AF' }} />
        {[0, 1, 2].map(index => (
          <View key={index} className='flex mb-3'>
            <View className='mr-3 items-center'>
              <View className='rounded-full' style={{ width: '9px', height: '9px', backgroundColor: primary }} />
              <View style={{ width: '1px', height: '28px', marginLeft: '4px', backgroundColor: secondary }} />
            </View>
            <View className='flex-1'>
              <Section color={primary} />
            </View>
          </View>
        ))}
      </View>
    )
  }

  if (style === 'split-header') {
    return (
      <View className='h-48 bg-white overflow-hidden' style={{ border: `1px solid ${secondary}` }}>
        <View className='flex'>
          <View className='px-4 py-4' style={{ width: '58%', backgroundColor: primary }}>
            <View className='h-3 rounded-full bg-white mb-2' style={{ width: '70%' }} />
            <View className='h-1 rounded-full bg-white opacity-70' style={{ width: '50%' }} />
          </View>
          <View className='flex-1 px-3 py-4' style={{ backgroundColor: secondary }}>
            <Lines color='rgba(0,0,0,0.18)' count={3} />
          </View>
        </View>
        <View className='flex px-4 py-4'>
          <View className='mr-4' style={{ width: '32%' }}>
            <Section color={primary} />
            <Section color={primary} />
          </View>
          <View className='flex-1'>
            <Section color={primary} />
            <Section color={primary} />
          </View>
        </View>
      </View>
    )
  }

  if (style === 'accent-card') {
    return (
      <View className='h-48 px-4 py-4 overflow-hidden' style={{ backgroundColor: config.backgroundColor || '#FFFFFF', border: `1px solid ${secondary}` }}>
        <View className='rounded-lg px-3 py-3 mb-3' style={{ backgroundColor: primary }}>
          <View className='h-3 rounded-full bg-white mb-2' style={{ width: '64%' }} />
          <View className='h-1 rounded-full bg-white opacity-70' style={{ width: '42%' }} />
        </View>
        {[0, 1, 2].map(index => (
          <View key={index} className='rounded-lg px-3 py-2 mb-2 bg-white'>
            <Section color={primary} />
          </View>
        ))}
      </View>
    )
  }

  return (
    <View className='h-48 bg-white px-5 py-5 overflow-hidden' style={{ border: `2px solid ${primary}` }}>
      <View className='h-4 rounded-full mb-2' style={{ width: '70%', backgroundColor: primary }} />
      <View className='h-1 rounded-full mb-5' style={{ width: '50%', backgroundColor: '#9CA3AF' }} />
      <Section color={primary} />
      <Section color={primary} />
      <Section color={primary} />
      <Text className='text-xs font-bold mt-2 block' style={{ color: primary }}>{template.name}</Text>
    </View>
  )
}
