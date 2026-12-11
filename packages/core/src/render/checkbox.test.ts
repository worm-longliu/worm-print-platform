import { describe, expect, it } from 'vitest'
import { pointsToMm } from '../unit-system.js'
import { createDefaultOptions } from '../designer/utils/element-factory.js'
import {
  CHECKBOX_PATHS,
  isCheckedValue,
  resolveCheckboxBorder,
  resolveCheckboxGeometry,
  resolveCheckboxLabelLayout,
  resolveCheckboxSvgSpec,
} from './checkbox.js'

describe('复选框：出厂默认值快照', () => {
  it('checkbox 默认值', () => {
    expect(createDefaultOptions('checkbox')).toMatchObject({
      width: 3.5, height: 3.5, borderWidth: 0.75, borderColor: '#333',
      checkedStyle: 'check', checkedLineWidth: 0.6, checkedPadding: 0.6, checkboxRadius: 0,
    })
  })

  it('checkboxLabel 默认值', () => {
    expect(createDefaultOptions('checkboxLabel')).toMatchObject({
      width: 20, height: 3.5, borderWidth: 0.75, borderColor: '#333',
      checkedStyle: 'check', checkedLineWidth: 0.6, checkedPadding: 0.6, checkboxRadius: 0,
      labelPosition: 'left', labelGap: 1.5, formatter: '',
    })
  })
})

describe('复选框：checked 真值判定', () => {
  it.each([true, 'true', 1, '1', 'Y', '是'])('真值 %j 判真', value => {
    expect(isCheckedValue(value)).toBe(true)
  })

  it.each([false, 'false', 0, '0', 'N', '否', '', undefined, null, {}, [], '{isVaccinated}', 2])(
    '非真值 %j 判假',
    value => {
      expect(isCheckedValue(value)).toBe(false)
    },
  )
})

describe('复选框：几何与线宽', () => {
  it('方框取元素盒，勾选区为短边扣两倍内边距', () => {
    const g = resolveCheckboxGeometry({
      width: 3.5, height: 3.5, checkedPadding: 0.6, checkedLineWidth: 0.6,
    })
    expect(g.ok).toBe(true)
    if (!g.ok) return
    expect(g.boxWidthMm).toBe(3.5)
    expect(g.boxHeightMm).toBe(3.5)
    expect(g.sizeMm).toBeCloseTo(2.3, 10)
    // viewBox 100 口径：线宽(mm) / S(mm) × 100
    expect(g.strokeWidth).toBeCloseTo((pointsToMm(0.6) / 2.3) * 100, 10)
  })

  it('checkboxLabel 的方框恒为 height×height', () => {
    const g = resolveCheckboxGeometry({
      variant: 'label', width: 20, height: 3.5, checkedPadding: 0.6, checkedLineWidth: 0.6,
    })
    expect(g.ok).toBe(true)
    if (!g.ok) return
    expect(g.boxWidthMm).toBe(3.5)
    expect(g.boxHeightMm).toBe(3.5)
    expect(g.sizeMm).toBeCloseTo(3.5 - 1.2, 10)
  })

  it('内边距吃掉整格时判退化，不再画勾', () => {
    const g = resolveCheckboxGeometry({
      width: 1, height: 1, checkedPadding: 0.6, checkedLineWidth: 0.6,
    })
    expect(g.ok).toBe(false)
    if (g.ok) return
    expect(g.code).toBe('checkbox.degenerate-box')
    expect(g.message).toContain('内边距')
  })
})

describe('复选框：OFD 安全 SVG 规格', () => {
  it('check 只产出 path，坐标来自同一常量且描边是标签属性', () => {
    const spec = resolveCheckboxSvgSpec({ checkedStyle: 'check', strokeWidth: 12 })
    expect(spec).toEqual({
      kind: 'path', d: CHECKBOX_PATHS.check, fill: 'none',
      stroke: '#333333', strokeWidth: 12, strokeLinecap: 'round',
    })
  })

  it('cross 复用 cross 点集', () => {
    const spec = resolveCheckboxSvgSpec({ checkedStyle: 'cross', strokeWidth: 8 })
    expect(spec.kind).toBe('path')
    if (spec.kind !== 'path') return
    expect(spec.d).toBe(CHECKBOX_PATHS.cross)
  })

  it('fill 只产出 rect，颜色进 fill 属性', () => {
    const spec = resolveCheckboxSvgSpec({ checkedStyle: 'fill', checkedColor: '#ff0000' })
    expect(spec).toEqual({ kind: 'rect', x: 0, y: 0, width: 100, height: 100, fill: '#ff0000' })
  })

  it('缺省样式为 check、缺省颜色为 #333333', () => {
    const spec = resolveCheckboxSvgSpec({ strokeWidth: 5 })
    expect(spec.kind).toBe('path')
    if (spec.kind !== 'path') return
    expect(spec.d).toBe(CHECKBOX_PATHS.check)
    expect(spec.stroke).toBe('#333333')
  })
})

describe('复选框：边框判据与 parseBorder 同语义', () => {
  it('有效宽度与线型输出 pt 边框', () => {
    expect(resolveCheckboxBorder({ borderWidth: 0.75, borderStyle: 'solid', borderColor: '#333' }))
      .toBe('0.75pt solid #333')
  })

  it('线型 none 或宽度不大于 0 时不输出边框', () => {
    expect(resolveCheckboxBorder({ borderWidth: 0.75, borderStyle: 'none' })).toBeUndefined()
    expect(resolveCheckboxBorder({ borderWidth: 0, borderStyle: 'solid' })).toBeUndefined()
    expect(resolveCheckboxBorder({})).toBeUndefined()
  })

  it('非法线型回落实线，颜色缺省 #333', () => {
    expect(resolveCheckboxBorder({ borderWidth: 1, borderStyle: 'wavy' })).toBe('1pt solid #333')
  })
})

describe('复选框：checkboxLabel 排版', () => {
  it('标签为空时间距归零', () => {
    const layout = resolveCheckboxLabelLayout({ width: 20, height: 3.5, label: '', labelGap: 1.5 })
    expect(layout.gap).toBe(0)
    expect(layout.labelWidth).toBeCloseTo(20 - 3.5, 10)
  })

  it('标签非空时用 labelGap，宽度扣掉方框与间距', () => {
    const layout = resolveCheckboxLabelLayout({ width: 20, height: 3.5, label: 'A', labelGap: 1.5 })
    expect(layout.gap).toBe(1.5)
    expect(layout.labelWidth).toBeCloseTo(20 - 3.5 - 1.5, 10)
  })

  it('labelPosition 决定框与标签顺序，缺省 left 即框在前', () => {
    expect(resolveCheckboxLabelLayout({ width: 20, height: 3.5, label: 'A', labelGap: 1.5 }).order)
      .toEqual(['box', 'label'])
    expect(resolveCheckboxLabelLayout({ width: 20, height: 3.5, label: 'A', labelGap: 1.5, labelPosition: 'right' }).order)
      .toEqual(['label', 'box'])
  })
})
