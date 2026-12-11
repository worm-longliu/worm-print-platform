import { describe, expect, it } from 'vitest'
import { generateHtml } from './html-generator.js'
import { bindData } from './data-binder.js'
import type { PageLayout, TemplateData } from './types.js'

function checkboxTemplate(type: 'checkbox' | 'checkboxLabel', options: Record<string, unknown>): TemplateData {
  return {
    paperSize: 'A4',
    orientation: 'portrait',
    margins: { top: 10, right: 10, bottom: 10, left: 10 },
    header: { height: 0, elements: [] },
    footer: { height: 0, elements: [] },
    elements: [{
      id: 'cb-1',
      type,
      options: { left: 0, top: 0, width: 3.5, height: 3.5, ...options },
    }],
  } as unknown as TemplateData
}

const layout: PageLayout[] = [{
  pageIndex: 0,
  sections: [{ elementId: 'cb-1', type: 'element', renderTop: 0 }],
}]

function html(type: 'checkbox' | 'checkboxLabel', options: Record<string, unknown>): string {
  return generateHtml(checkboxTemplate(type, options), layout, {})
}

describe('复选框出纸：checked 表达式绑定', () => {
  it('表达式在绑定阶段按当前行数据求值，缺字段按假', () => {
    const tpl = checkboxTemplate('checkbox', { checked: '{isVaccinated}' })
    const bound = bindData(tpl, { isVaccinated: 'Y' })
    expect((bound.elements![0]!.options as Record<string, unknown>).checked).toBe('Y')
    expect(generateHtml(bound, layout, { isVaccinated: 'Y' })).toContain('<path')

    const missing = bindData(tpl, {})
    expect((missing.elements![0]!.options as Record<string, unknown>).checked).toBe('')
    expect(generateHtml(missing, layout, {})).not.toContain('<svg')
  })
})

describe('复选框出纸：盒与勾选图形', () => {
  it('勾选时输出方框、背景色与 OFD 安全的 path 勾', () => {
    const out = html('checkbox', {
      checked: true,
      borderWidth: 0.75,
      borderColor: '#333',
      checkboxRadius: 1,
      backgroundColor: '#ff0000',
      checkedPadding: 0.6,
      checkedLineWidth: 0.6,
    })
    expect(out).toContain('border:0.75pt solid #333')
    expect(out).toContain('border-radius:1mm')
    expect(out).toContain('background-color:#ff0000')
    expect(out).toContain('viewBox="0 0 100 100"')
    expect(out).toContain('<path d="M 20 55 L 42 76 L 80 26"')
    expect(out).toContain('stroke="#333333"')
    expect(out).toMatch(/stroke-width="[\d.]+"/)
    expect(out).toContain('stroke-linecap="round"')
    expect(out).not.toContain('<polyline')
    expect(out).not.toContain('<line')
  })

  it('未勾选时仍有方框，但不输出 SVG', () => {
    const out = html('checkbox', { checked: false })
    expect(out).toContain('border:0.75pt solid #333')
    expect(out).not.toContain('<svg')
  })

  it('cross 与 fill 分别输出叉点集和实心 rect', () => {
    const cross = html('checkbox', { checked: true, checkedStyle: 'cross' })
    expect(cross).toContain('<path d="M 25 25 L 75 75 M 75 25 L 25 75"')
    const fill = html('checkbox', { checked: true, checkedStyle: 'fill', checkedColor: '#ff0000' })
    expect(fill).toContain('<rect x="0" y="0" width="100" height="100" fill="#ff0000"')
    expect(fill).not.toContain('<path')
  })

  it('borderStyle none 不输出 border，但背景色仍由本分支输出', () => {
    const out = html('checkbox', {
      checked: true, borderStyle: 'none', borderWidth: 0.75, backgroundColor: '#00ff00',
    })
    expect(out).not.toMatch(/[;"]border:/)
    expect(out).toContain('background-color:#00ff00')
    expect(out).toContain('<path')
  })

  it('内边距吃掉整格时只画框不画勾', () => {
    const out = html('checkbox', { checked: true, width: 1, height: 1, checkedPadding: 0.6 })
    expect(out).toContain('border:0.75pt solid #333')
    expect(out).not.toContain('<svg')
  })
})

describe('复选框出纸：checkboxLabel 排版', () => {
  it('标签为空时间距为 0', () => {
    const out = html('checkboxLabel', { checked: true, formatter: '', width: 20 })
    expect(out).toContain('margin-left:0mm')
    expect(out).not.toContain('margin-left:1.5mm')
  })

  it('标签非空时按 labelGap 留间距', () => {
    const out = html('checkboxLabel', { checked: true, formatter: '签名', width: 20, labelGap: 1.5 })
    expect(out).toContain('margin-left:1.5mm')
    expect(out).toContain('签名')
  })

  it('labelPosition right 时标签在前、方框在后', () => {
    const out = html('checkboxLabel', { checked: true, formatter: '签名', width: 20, labelPosition: 'right' })
    expect(out.indexOf('签名')).toBeLessThan(out.indexOf('<svg'))
    expect(out).toContain('margin-right:1.5mm')
  })

  it('外层背景色铺满整个元素盒，方框另有自己的边框', () => {
    const out = html('checkboxLabel', {
      checked: true, formatter: '签名', width: 20, height: 3.5,
      backgroundColor: '#eeeeee', borderColor: '#123456',
    })
    expect(out).toContain('background-color:#eeeeee')
    expect(out).toContain('border:0.75pt solid #123456')
  })
})
