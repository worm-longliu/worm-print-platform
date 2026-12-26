import type { PrintBusinessField } from '../types.js'
import { groupFields } from './field-groups.js'
import type { FieldGroup } from './field-groups.js'

export interface PathIndexOptions {
  /** 每层数组最多展开的元素下标数（超出仅显示计数提示，不生成条目） */
  maxIndices?: number
  /** 弹窗候选条目总上限，防止多层数组嵌套产生笛卡尔式膨胀 */
  maxEntries?: number
}

export interface PathIndex {
  /** 展平后的全路径候选字段（含相对全路径与 [n] 数值 Key 路径） */
  fields: PrintBusinessField[]
  /** 按路径前缀分组后的结果，直接供表达式弹窗使用 */
  groups: FieldGroup[]
  /** 宿主声明的相对全路径字段（循环模板优先插入） */
  relativeFields: PrintBusinessField[]
  /** 是否因上限截断 */
  truncated: boolean
}

const DEFAULT_MAX_INDICES = 8
const DEFAULT_MAX_ENTRIES = 400

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function fieldTypeOf(value: unknown): PrintBusinessField['fieldType'] {
  if (Array.isArray(value)) return 'list'
  if (isRecord(value)) return 'object'
  if (typeof value === 'number') return 'number'
  if (typeof value === 'boolean') return 'boolean'
  return 'string'
}

/**
 * 对一份示例数据快照一次性遍历，生成「全路径 + 数值 Key [n]」的表达式弹窗候选。
 * 同时保留宿主 fields 声明的相对全路径，供循环容器与表格插入不带下标的路径。
 */
export function buildPathIndex(
  data: unknown,
  declaredFields: readonly PrintBusinessField[] = [],
  options: PathIndexOptions = {},
): PathIndex {
  const maxIndices = options.maxIndices ?? DEFAULT_MAX_INDICES
  const maxEntries = options.maxEntries ?? DEFAULT_MAX_ENTRIES
  const labelByPath = new Map<string, string>()
  const typeByPath = new Map<string, PrintBusinessField['fieldType']>()
  const orderByPath = new Map<string, number>()
  for (const f of declaredFields) {
    labelByPath.set(f.fieldKey, f.fieldLabel)
    typeByPath.set(f.fieldKey, f.fieldType)
    orderByPath.set(f.fieldKey, f.sortOrder ?? 0)
  }

  const fields: PrintBusinessField[] = []
  const seen = new Set<string>()
  let truncated = false
  let order = declaredFields.length

  /** 去掉 [n] 下标得到相对全路径，用于复用宿主字段的中文标签与类型 */
  const relativeKeyOf = (path: string): string => path.replace(/\[[0-9]+\]/g, '')

  const push = (path: string, label: string, fieldType: PrintBusinessField['fieldType'], sortOrder: number) => {
    if (seen.has(path)) return
    if (fields.length >= maxEntries) { truncated = true; return }
    seen.add(path)
    const relative = relativeKeyOf(path)
    fields.push({
      id: `pi-${fields.length}`,
      fieldKey: path,
      fieldLabel: labelByPath.get(path) ?? labelByPath.get(relative) ?? label,
      fieldType: typeByPath.get(path) ?? typeByPath.get(relative) ?? fieldType,
      sortOrder,
    })
  }

  // 宿主声明的相对全路径排在前面，保证循环模板默认可见且优先命中
  for (const f of declaredFields) {
    push(f.fieldKey, f.fieldLabel || f.fieldKey, f.fieldType, f.sortOrder ?? 0)
  }

  const visit = (value: unknown, path: string, depth: number) => {
    if (fields.length >= maxEntries) { truncated = true; return }
    if (Array.isArray(value)) {
      const shown = Math.min(value.length, maxIndices)
      if (value.length > shown) truncated = true
      for (let i = 0; i < shown; i++) {
        const itemPath = `${path}[${i}]`
        const item = value[i]
        const itemType = fieldTypeOf(item)
        push(itemPath, `${labelByPath.get(path) ?? path}[${i}]`, itemType, order++)
        if (fields.length >= maxEntries) { truncated = true; return }
        if (i === 0 || (isRecord(item) || Array.isArray(item))) {
          visit(item, itemPath, depth + 1)
        }
      }
      return
    }
    if (!isRecord(value)) return
    for (const [k, v] of Object.entries(value)) {
      if (k.startsWith('$') || k === '__proto__' || k === 'constructor' || k === 'prototype') continue
      const childPath = !path ? k
        : /^[A-Za-z0-9_$一-鿿]+$/.test(k) ? `${path}.${k}` : `${path}[${JSON.stringify(k)}]`
      const label = labelByPath.get(childPath) ?? (path ? `${k}` : k)
      push(childPath, label, fieldTypeOf(v), orderByPath.get(childPath) ?? order++)
      if (fields.length >= maxEntries) { truncated = true; return }
      visit(v, childPath, depth + 1)
    }
  }

  if (isRecord(data) || Array.isArray(data)) visit(data, '', 0)
  const relativeFields = fields.filter(f => !f.fieldKey.includes('['))
  const groups = groupFields(fields)
  return { fields, groups, relativeFields, truncated }
}
