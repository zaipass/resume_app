const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const API_KEY = process.env.AI_API_KEY
const API_URL = process.env.AI_API_URL || 'https://api.openai.com/v1/chat/completions'

const MODULE_PROMPTS = {
  selfEvaluation: '你是一位专业的简历顾问。请优化以下自我评价，使其更专业、更有吸引力，突出个人优势和职业素养。保持原意，不要编造经历。直接返回优化后的文本，不需要解释。',
  workExperience: '你是一位专业的简历顾问。请优化以下工作经历描述，使用更专业的动词和数据化表达（如有数据请保留），突出成果和影响力。直接返回优化后的文本。',
  projectExperience: '你是一位专业的简历顾问。请优化以下项目经历描述，突出技术亮点和个人贡献，使用 STAR 法则。直接返回优化后的文本。',
  campusExperience: '你是一位专业的简历顾问。请优化以下在校经历描述，使其更专业、更有条理。直接返回优化后的文本。',
  internship: '你是一位专业的简历顾问。请优化以下实习经历描述，使用更专业的表达，突出收获和成长。直接返回优化后的文本。',
  default: '你是一位专业的简历顾问。请优化以下文本，使其更专业、简洁、有吸引力。直接返回优化后的文本。',
}

exports.main = async (event) => {
  const { text, moduleType } = event
  if (!text || !text.trim()) return { code: -1, message: '文本不能为空' }

  const prompt = MODULE_PROMPTS[moduleType] || MODULE_PROMPTS.default

  try {
    const response = await cloud.openapi.cloudbase.request({
      url: API_URL,
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      data: {
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: prompt },
          { role: 'user', content: text }
        ],
        temperature: 0.7,
        max_tokens: 2000
      }
    })

    const content = response.data.choices[0].message.content
    return { code: 0, data: content, message: 'ok' }
  } catch (err) {
    console.error('AI optimize error:', err)
    return { code: -1, message: 'AI 服务暂不可用' }
  }
}
