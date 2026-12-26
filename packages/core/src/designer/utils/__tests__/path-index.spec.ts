import { describe, expect, it } from 'vitest'
import type { PrintBusinessField } from '../../types.js'
import { buildPathIndex } from '../path-index.js'

const fields: PrintBusinessField[] = [
  { id: '1', fieldKey: 'groups', fieldLabel: '药品组', fieldType: 'list', sortOrder: 1 },
  { id: '2', fieldKey: 'groups.usage', fieldLabel: '用法', fieldType: 'string', sortOrder: 2 },
  { id: '3', fieldKey: 'groups.lines', fieldLabel: '药品行', fieldType: 'list', sortOrder: 3 },
  { id: '4', fieldKey: 'groups.lines.name', fieldLabel: '药品名称', fieldType: 'string', sortOrder: 4 },
]

const data = {
  groups: [
    { usage: '静脉输液', lines: [{ name: '葡萄糖' }, { name: '氨茶碱' }] },
    { usage: '口服', lines: [{ name: '阿奇霉素' }] },
  ],
}

describe('全路径索引与数值 Key 候选', () => {
  it('同时产出相对全路径与 [n] 精确全路径，并保留字段中文标签', () => {
    const index = buildPathIndex(data, fields)
    const keys = index.fields.map(f => f.fieldKey)
    expect(keys).toContain('groups.usage')
    expect(keys).toContain('groups.lines.name')
    expect(keys).toContain('groups[0].usage')
    expect(keys).toContain('groups[0].lines[1].name')
    expect(keys).toContain('groups[1].lines[0].name')
    expect(index.fields.find(f => f.fieldKey === 'groups.lines.name')!.fieldLabel).toBe('药品名称')
    expect(index.relativeFields.map(f => f.fieldKey)).toContain('groups.usage')
    expect(index.groups.some(g => g.key === 'groups[0].lines[1]')).toBe(true)
    expect(index.truncated).toBe(false)
  })

  it('大数组按上限截断，不产生笛卡尔式膨胀', () => {
    const large = { groups: Array.from({ length: 120 }, () => ({ lines: Array.from({ length: 50 }, (_, i) => ({ name: `n${i}` })) })) }
    const index = buildPathIndex(large, fields, { maxIndices: 5, maxEntries: 120 })
    expect(index.fields.length).toBeLessThanOrEqual(120)
    expect(index.truncated).toBe(true)
    expect(index.fields.some(f => f.fieldKey === 'groups[0].lines[0].name')).toBe(true)
  })
})
