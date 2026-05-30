const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

const TEMPLATES = [
  {
    _id: 'classic-blue',
    name: '简约蓝',
    thumbnail: '#2563EB',
    config: { primaryColor: '#2563EB', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 1,
    isActive: true,
  },
  {
    _id: 'navy-business',
    name: '商务深蓝',
    thumbnail: '#1E3A5F',
    config: { primaryColor: '#1E3A5F', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 2,
    isActive: true,
  },
  {
    _id: 'teal-fresh',
    name: '清新墨绿',
    thumbnail: '#0D9488',
    config: { primaryColor: '#0D9488', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 3,
    isActive: true,
  },
  {
    _id: 'warm-orange',
    name: '温暖橙红',
    thumbnail: '#EA580C',
    config: { primaryColor: '#EA580C', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 4,
    isActive: true,
  },
  {
    _id: 'elegant-purple',
    name: '典雅紫',
    thumbnail: '#7C3AED',
    config: { primaryColor: '#7C3AED', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 5,
    isActive: true,
  },
  {
    _id: 'minimal-charcoal',
    name: '极简炭黑',
    thumbnail: '#1F2937',
    config: { primaryColor: '#1F2937', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 8, fontSize: 10 },
    sortOrder: 6,
    isActive: true,
  },
  {
    _id: 'dual-business',
    name: '双栏商务',
    thumbnail: '#1E3A5F',
    config: { primaryColor: '#1E3A5F', fontFamily: 'PingFang SC', layout: 'two-column', spacing: 4, fontSize: 10 },
    sortOrder: 7,
    isActive: true,
  },
  {
    _id: 'dual-modern',
    name: '双栏现代',
    thumbnail: '#0891B2',
    config: { primaryColor: '#0891B2', fontFamily: 'PingFang SC', layout: 'two-column', spacing: 4, fontSize: 10 },
    sortOrder: 8,
    isActive: true,
  },
  {
    _id: 'rose-pink',
    name: '玫瑰粉',
    thumbnail: '#E11D48',
    config: { primaryColor: '#E11D48', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 9,
    isActive: true,
  },
  {
    _id: 'classic-gray',
    name: '经典灰',
    thumbnail: '#4B5563',
    config: { primaryColor: '#4B5563', fontFamily: 'PingFang SC', layout: 'single-column', spacing: 6, fontSize: 11 },
    sortOrder: 10,
    isActive: true,
  },
]

exports.main = async (event, context) => {
  const templates = db.collection('templates')
  let inserted = 0
  let skipped = 0

  for (const tpl of TEMPLATES) {
    try {
      const existing = await templates.doc(tpl._id).get()
      if (existing.data) {
        skipped++
        continue
      }
    } catch (e) {
      // Document doesn't exist, proceed to add
    }
    await templates.add({ data: tpl })
    inserted++
  }

  return {
    code: 0,
    data: { inserted, skipped, total: TEMPLATES.length },
    message: `插入 ${inserted} 条，跳过 ${skipped} 条（已存在）`,
  }
}
