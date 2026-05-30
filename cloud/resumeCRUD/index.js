const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

exports.main = async (event, context) => {
  const { action } = event
  const { OPENID } = cloud.getWXContext()
  const resumes = db.collection('resumes')

  switch (action) {
    case 'save': {
      const { resume } = event
      if (!resume) return { code: -1, message: '参数错误' }
      const now = Date.now()
      if (resume._id) {
        delete resume._openid
        await resumes.doc(resume._id).update({
          data: { ...resume, updatedAt: now }
        })
        return { code: 0, data: resume._id, message: '更新成功' }
      } else {
        const result = await resumes.add({
          data: { ...resume, _openid: OPENID, createdAt: now, updatedAt: now }
        })
        return { code: 0, data: result._id, message: '保存成功' }
      }
    }

    case 'get': {
      const { id } = event
      if (!id) return { code: -1, message: '缺少简历 ID' }
      const doc = await resumes.doc(id).get()
      if (doc.data._openid !== OPENID) return { code: -1, message: '无权限访问' }
      return { code: 0, data: doc.data, message: 'ok' }
    }

    case 'list': {
      const result = await resumes.where({ _openid: OPENID }).orderBy('updatedAt', 'desc').get()
      return { code: 0, data: result.data, message: 'ok' }
    }

    case 'delete': {
      const { id } = event
      if (!id) return { code: -1, message: '缺少简历 ID' }
      const doc = await resumes.doc(id).get()
      if (doc.data._openid !== OPENID) return { code: -1, message: '无权限' }
      await resumes.doc(id).remove()
      return { code: 0, message: '删除成功' }
    }

    case 'listTemplates': {
      const templates = db.collection('templates')
      const result = await templates.where({ isActive: true }).orderBy('sortOrder', 'asc').get()
      return { code: 0, data: result.data, message: 'ok' }
    }

    case 'getTemplate': {
      const { id } = event
      if (!id) return { code: -1, message: '缺少模板 ID' }
      const templates = db.collection('templates')
      try {
        const doc = await templates.doc(id).get()
        if (doc.data) return { code: 0, data: doc.data, message: 'ok' }
        return { code: -1, message: '模板不存在' }
      } catch (e) {
        return { code: -1, message: '模板不存在' }
      }
    }

    default:
      return { code: -1, message: '未知操作' }
  }
}
