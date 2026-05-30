const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

const baseConfig = config => ({
  fontFamily: 'PingFang SC',
  spacing: 6,
  fontSize: 10,
  photoShape: 'circle',
  ...config,
})

const TEMPLATES = [
  {
    _id: 'black-white-minimalist',
    name: '黑白极简 CV',
    thumbnail: 'template:black-white-minimalist',
    config: baseConfig({
      primaryColor: '#2F3746',
      secondaryColor: '#E6E8EC',
      sidebarColor: '#303949',
      backgroundColor: '#FFFFFF',
      textColor: '#313845',
      layout: 'two-column',
      visualStyle: 'left-sidebar',
      spacing: 6,
      fontSize: 10,
    }),
    sortOrder: 1,
    isActive: true,
  },
  {
    _id: 'blue-gray-professional',
    name: '蓝灰专业 CV',
    thumbnail: 'template:blue-gray-professional',
    config: baseConfig({
      primaryColor: '#2F394A',
      secondaryColor: '#D9D9D9',
      sidebarColor: '#E1E1E1',
      backgroundColor: '#FFFFFF',
      textColor: '#2E3440',
      layout: 'two-column',
      visualStyle: 'top-band-sidebar',
      spacing: 5,
      fontSize: 10,
    }),
    sortOrder: 2,
    isActive: true,
  },
  {
    _id: 'executive-timeline',
    name: '高管时间轴',
    thumbnail: 'template:executive-timeline',
    config: baseConfig({
      primaryColor: '#253858',
      secondaryColor: '#F2F4F7',
      sidebarColor: '#FFFFFF',
      backgroundColor: '#FFFFFF',
      textColor: '#1F2937',
      layout: 'single-column',
      visualStyle: 'timeline',
      spacing: 7,
      fontSize: 10,
    }),
    sortOrder: 3,
    isActive: true,
  },
  {
    _id: 'modern-split-green',
    name: '墨绿分栏',
    thumbnail: 'template:modern-split-green',
    config: baseConfig({
      primaryColor: '#0F766E',
      secondaryColor: '#E0F2F1',
      sidebarColor: '#0F766E',
      backgroundColor: '#FFFFFF',
      textColor: '#1F2937',
      layout: 'two-column',
      visualStyle: 'split-header',
      spacing: 5,
      fontSize: 10,
    }),
    sortOrder: 4,
    isActive: true,
  },
  {
    _id: 'editorial-frame',
    name: '杂志边框',
    thumbnail: 'template:editorial-frame',
    config: baseConfig({
      primaryColor: '#111827',
      secondaryColor: '#F3F4F6',
      sidebarColor: '#FFFFFF',
      backgroundColor: '#FFFFFF',
      textColor: '#111827',
      layout: 'single-column',
      visualStyle: 'minimal-frame',
      photoShape: 'square',
      spacing: 8,
      fontSize: 10,
    }),
    sortOrder: 5,
    isActive: true,
  },
  {
    _id: 'warm-accent-card',
    name: '暖色模块卡',
    thumbnail: 'template:warm-accent-card',
    config: baseConfig({
      primaryColor: '#C2410C',
      secondaryColor: '#FFF3E8',
      sidebarColor: '#FFFFFF',
      backgroundColor: '#FFF8F2',
      textColor: '#2F2A24',
      layout: 'single-column',
      visualStyle: 'accent-card',
      photoShape: 'square',
      spacing: 7,
      fontSize: 10,
    }),
    sortOrder: 6,
    isActive: true,
  },
  {
    _id: 'navy-sidebar',
    name: '深蓝侧栏',
    thumbnail: 'template:navy-sidebar',
    config: baseConfig({
      primaryColor: '#1E3A5F',
      secondaryColor: '#D8E2EF',
      sidebarColor: '#1E3A5F',
      backgroundColor: '#FFFFFF',
      textColor: '#2D3440',
      layout: 'two-column',
      visualStyle: 'left-sidebar',
      spacing: 5,
      fontSize: 10,
    }),
    sortOrder: 7,
    isActive: true,
  },
  {
    _id: 'cyan-top-band',
    name: '青蓝横幅',
    thumbnail: 'template:cyan-top-band',
    config: baseConfig({
      primaryColor: '#0E7490',
      secondaryColor: '#DFF6FA',
      sidebarColor: '#E8F4F6',
      backgroundColor: '#FFFFFF',
      textColor: '#243442',
      layout: 'two-column',
      visualStyle: 'top-band-sidebar',
      spacing: 5,
      fontSize: 10,
    }),
    sortOrder: 8,
    isActive: true,
  },
  {
    _id: 'rose-timeline',
    name: '玫瑰时间轴',
    thumbnail: 'template:rose-timeline',
    config: baseConfig({
      primaryColor: '#BE123C',
      secondaryColor: '#FFF1F2',
      sidebarColor: '#FFFFFF',
      backgroundColor: '#FFFFFF',
      textColor: '#2D2A32',
      layout: 'single-column',
      visualStyle: 'timeline',
      photoShape: 'square',
      spacing: 7,
      fontSize: 10,
    }),
    sortOrder: 9,
    isActive: true,
  },
  {
    _id: 'slate-accent-card',
    name: '冷灰块面',
    thumbnail: 'template:slate-accent-card',
    config: baseConfig({
      primaryColor: '#475569',
      secondaryColor: '#EEF2F7',
      sidebarColor: '#FFFFFF',
      backgroundColor: '#F8FAFC',
      textColor: '#263241',
      layout: 'single-column',
      visualStyle: 'accent-card',
      spacing: 7,
      fontSize: 10,
    }),
    sortOrder: 10,
    isActive: true,
  },
]

exports.main = async () => {
  const templates = db.collection('templates')
  let inserted = 0
  let updated = 0

  for (const tpl of TEMPLATES) {
    try {
      const existing = await templates.doc(tpl._id).get()
      if (existing.data) {
        const { _id, ...data } = tpl
        await templates.doc(tpl._id).update({ data })
        updated++
        continue
      }
    } catch (e) {
      // Document does not exist, proceed to add.
    }

    await templates.add({ data: tpl })
    inserted++
  }

  return {
    code: 0,
    data: { inserted, updated, total: TEMPLATES.length },
    message: `插入 ${inserted} 条，更新 ${updated} 条`,
  }
}
