import type { Resume, ResumeModule } from '../types/resume'
import { ModuleType } from '../types/resume'

const objectFieldModules = new Set<ModuleType>([
  ModuleType.JobIntention,
  ModuleType.SelfEvaluation,
])

export function normalizeResume(resume: Resume): Resume {
  const modules = Array.isArray(resume.modules) ? resume.modules : []

  return {
    ...resume,
    modules: [...modules]
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map((module, index) => normalizeModule(module, index)),
  }
}

function normalizeModule(module: ResumeModule, index: number): ResumeModule {
  if (module.type === ModuleType.Custom) {
    const entries = Array.isArray(module.fields?.entries) ? module.fields.entries : []

    return {
      ...module,
      order: index,
      visible: module.visible !== false,
      fields: {
        entries: entries.map((entry: any) => ({
          fields: sanitizeStringRecord(entry?.fields),
        })),
      },
    }
  }

  return {
    ...module,
    order: index,
    visible: module.visible !== false,
    fields: module.fields ?? (objectFieldModules.has(module.type) ? {} : []),
  }
}

function sanitizeStringRecord(value: any): Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}

  return Object.entries(value).reduce<Record<string, string>>((result, [key, fieldValue]) => {
    result[key] = typeof fieldValue === 'string' ? fieldValue : String(fieldValue ?? '')
    return result
  }, {})
}

