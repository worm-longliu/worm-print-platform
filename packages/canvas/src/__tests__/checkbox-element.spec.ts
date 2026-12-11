// 复选框画布渲染器：几何/点集必须来自 core，设计态表达式显示空框。
import { describe, expect, it } from 'vitest'
import { CHECKBOX_PATHS } from '@worm-print-platform/core/designer'
import type { RuntimeElement } from '@worm-print-platform/core/designer'
import { getElementDefinition } from '../core/element-definitions'
import '../shell/elements'
import { render } from '../core/h'
import type { El } from '../core/h'

function element(type: string, options: Record<string, unknown> = {}): RuntimeElement {
  return {
    id: `el-${type}`,
    printElementType: { type, title: type },
    options: { left: 0, top: 0, width: 3.5, height: 3.5, ...options },
  } as unknown as RuntimeElement
}

function mount(type: string, options: Record<string, unknown> = {}): HTMLElement {
  const container = document.createElement('div')
  const renderer = getElementDefinition(type)?.renderContent
  expect(renderer, type).toBeTypeOf('function')
  render(renderer!(element(type, options), true) as El, container)
  return container
}

describe('复选框画布渲染', () => {
  it('字面勾选输出 core 的 check 点集，方框边框由自身分支画', () => {
    const root = mount('checkbox', { checked: true })
    const box = root.firstElementChild as HTMLElement
    expect(box.style.border).toContain('0.75pt solid')
    const path = box.querySelector('svg path')
    expect(path?.getAttribute('d')).toBe(CHECKBOX_PATHS.check)
    expect(path?.getAttribute('stroke')).toBe('#333333')
  })

  it('表达式在设计态显示空框，不求值', () => {
    const root = mount('checkbox', { checked: '{isVaccinated}' })
    expect(root.querySelector('svg')).toBeNull()
  })

  it('cross 样式复用 cross 点集', () => {
    const root = mount('checkbox', { checked: true, checkedStyle: 'cross' })
    expect(root.querySelector('svg path')?.getAttribute('d')).toBe(CHECKBOX_PATHS.cross)
  })

  it('checkboxLabel 标签为空时不留间距，右侧位把标签放前', () => {
    const empty = mount('checkboxLabel', { checked: true, width: 20, formatter: '' })
    const text = empty.querySelector('.print-checkbox-label-text') as HTMLElement
    expect(text.style.marginLeft).toBe('0mm')
    const right = mount('checkboxLabel', { checked: true, width: 20, formatter: 'A', labelPosition: 'right' })
    const box = right.querySelector('.print-checkbox-box')!
    const label = right.querySelector('.print-checkbox-label-text')!
    expect(label.compareDocumentPosition(box) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})
