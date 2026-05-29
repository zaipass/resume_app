const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })
const db = cloud.database()

const PdfPrinter = require('pdfmake/src/printer')

const fonts = {
  Roboto: {
    normal: 'node_modules/pdfmake/src/fonts/Roboto-Regular.ttf',
    bold: 'node_modules/pdfmake/src/fonts/Roboto-Medium.ttf',
  }
}

exports.main = async (event) => {
  const { resumeId } = event
  if (!resumeId) return { code: -1, message: '缺少 resumeId' }

  try {
    // Read resume data
    const resumeDoc = await db.collection('resumes').doc(resumeId).get()
    const resume = resumeDoc.data
    if (!resume) return { code: -1, message: '简历不存在' }

    // Read template config
    let templateConfig = {
      primaryColor: '#1d4ed8',
      fontFamily: 'Roboto',
      layout: 'single-column',
      spacing: 8,
      fontSize: 11
    }
    if (resume.templateId) {
      try {
        const tplDoc = await db.collection('templates').doc(resume.templateId).get()
        if (tplDoc.data) templateConfig = tplDoc.data.config
      } catch (e) {
        // Use default config
      }
    }

    const { basicInfo, modules, title } = resume
    const sorted = [...modules].sort((a, b) => a.order - b.order)

    // Build document content
    const content = [
      { text: title || basicInfo.name || '个人简历', style: 'header' },
      { text: basicInfo.name, style: 'name', color: templateConfig.primaryColor },
      {
        text: [basicInfo.age && `${basicInfo.age}岁`, basicInfo.gender, basicInfo.location]
          .filter(Boolean).join(' · '),
        style: 'subtitle'
      },
      { text: `${basicInfo.phone} | ${basicInfo.email}`, style: 'subtitle' },
    ]

    // Add module content
    sorted.forEach(mod => {
      content.push({ text: mod.title, style: 'sectionHeader', color: templateConfig.primaryColor })

      // Handle array fields (education, work experience, etc.)
      if (Array.isArray(mod.fields)) {
        mod.fields.forEach(item => {
          if (typeof item === 'object' && item !== null) {
            const line = Object.values(item).filter(v => v !== undefined && v !== null && v !== '').join(' | ')
            if (line) content.push({ text: line, margin: [0, 2, 0, 6] })
          } else if (typeof item === 'string' && item) {
            content.push({ text: item, margin: [0, 2, 0, 2] })
          }
        })
      } else if (typeof mod.fields === 'object' && mod.fields !== null) {
        // Handle single-object fields
        Object.entries(mod.fields).forEach(([key, val]) => {
          if (val && typeof val === 'string') {
            if (val.length > 80) {
              content.push({ text: val, margin: [0, 2, 0, 6], lineHeight: 1.5 })
            } else {
              content.push({ text: val, margin: [0, 2, 0, 2] })
            }
          }
        })
      }
    })

    const docDefinition = {
      pageSize: 'A4',
      pageMargins: [40, 40, 40, 40],
      defaultStyle: {
        font: 'Roboto',
        fontSize: templateConfig.fontSize,
      },
      content,
      styles: {
        header: { fontSize: 22, bold: true, margin: [0, 0, 0, 10], alignment: 'center' },
        name: { fontSize: 18, bold: true, margin: [0, 0, 0, 4] },
        subtitle: { fontSize: 10, color: '#666', margin: [0, 0, 0, 2] },
        sectionHeader: { fontSize: 14, bold: true, margin: [0, 10, 0, 4], decoration: 'underline' },
      }
    }

    // Generate PDF
    const printer = new PdfPrinter(fonts)
    const pdfDoc = printer.createPdfKitDocument(docDefinition)

    const chunks = []
    pdfDoc.on('data', chunk => chunks.push(chunk))
    const result = await new Promise((resolve, reject) => {
      pdfDoc.on('end', () => resolve(Buffer.concat(chunks)))
      pdfDoc.on('error', reject)
      pdfDoc.end()
    })

    // Upload to cloud storage
    const uploadRes = await cloud.uploadFile({
      cloudPath: `pdfs/${resumeId}_${Date.now()}.pdf`,
      fileContent: result
    })

    // Update resume record
    await db.collection('resumes').doc(resumeId).update({
      data: { status: 'generated', pdfFileId: uploadRes.fileID, updatedAt: Date.now() }
    })

    return { code: 0, data: { fileID: uploadRes.fileID }, message: '生成成功' }
  } catch (err) {
    console.error('generatePDF error:', err)
    return { code: -1, message: 'PDF 生成失败' }
  }
}
