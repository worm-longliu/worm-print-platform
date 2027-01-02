// @vitest-environment happy-dom
// 表格插入弹窗：静态预设网格拖选、动态表格列选与行结构预览，以及设计器素材点击/拖放接线。
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createTranslator, setLocale } from '@worm-print-platform/core/i18n'
import type { RuntimeElement, TableRow } from '@worm-print-platform/core/designer'
import { DesignerStore } from '../../core/store'
import { PrintDesignerElement, definePrintDesigner } from '../../print-designer'
import { mountTableInsertDialog } from '../table-insert-dialog'

function stubStorage() {
  const map = new Map<string, string>()
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    value: {
      getItem: (k: string) => (map.has(k) ? map.get(k)! : null),
      setItem: (k: string, v: string) => { map.set(k, String(v)) },
      removeItem: (k: string) => { map.delete(k) },
      clear: () => map.clear(),
    },
  })
}

function frame() {
  return new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
}

async function settle() { await frame(); await frame() }

const t = createTranslator('zh-CN')

describe('表格插入弹窗独立交互', () => {
  afterEach(() => document.body.replaceChildren())

  it('静态表格：默认 4×4，鼠标拖选实时更新行列与摘要，确认回传选中值', () => {
    const onConfirm = vi.fn()
    const host = document.createElement('div')
    document.body.appendChild(host)
    const unmount = mountTableInsertDialog(host, {
      mode: 'static', presetId: 'static', initialColumns: 4, initialRows: 4,
      maxColumns: 20, maxRows: 100, t, onConfirm, onCancel: () => {},
    })
    expect(host.querySelector('[data-test="table-insert-columns-input"]')?.getAttribute('value')).toBe('4')
    expect(host.querySelector('[data-test="table-insert-rows-input"]')?.getAttribute('value')).toBe('4')
    const cell = (r: number, c: number) => host.querySelector<HTMLElement>(`[data-test="table-insert-cell-${r}-${c}"]`)!
    cell(1, 2).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }))
    expect(host.querySelector<HTMLElement>('[data-test="table-insert-summary"]')?.textContent).toBe('已选 3 列 × 2 行')
    cell(3, 3).dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
    document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }))
    expect(host.querySelector<HTMLElement>('[data-test="table-insert-summary"]')?.textContent).toBe('已选 4 列 × 4 行')
    expect(cell(3, 3).classList.contains('is-selected')).toBe(true)
    expect(cell(3, 4).classList.contains('is-selected')).toBe(false)
    host.querySelector<HTMLElement>('[data-test="table-insert-confirm"]')!.click()
    expect(onConfirm).toHaveBeenCalledWith(expect.objectContaining({ columns: 4, rows: 4 }))
    unmount()
  })

  it('动态表格：列数、标题行数、本页小计与汇总行联动预览并回传', () => {
    const onConfirm = vi.fn()
    const host = document.createElement('div')
    document.body.appendChild(host)
    mountTableInsertDialog(host, {
      mode: 'dynamic', initialColumns: 3, maxColumns: 20, maxHeaderRows: 10, t, onConfirm, onCancel: () => {},
    })
    const rows = () => Array.from(host.querySelectorAll<HTMLElement>('[data-test="table-insert-preview"] [data-row-kind]'))
      .map(node => node.dataset.rowKind)
    expect(rows()).toEqual(['header', 'data', 'summary'])
    const subtotal = host.querySelector<HTMLInputElement>('[data-test="table-insert-subtotal"]')!
    expect(subtotal.checked).toBe(false)
    subtotal.checked = true
    subtotal.dispatchEvent(new Event('change', { bubbles: true }))
    expect(rows()).toEqual(['header', 'data', 'subtotal', 'summary'])
    const headerInput = host.querySelector<HTMLInputElement>('[data-test="table-insert-header-rows-input"]')!
    headerInput.value = '2'
    headerInput.dispatchEvent(new Event('change', { bubbles: true }))
    expect(rows()).toEqual(['header', 'header', 'data', 'subtotal', 'summary'])
    host.querySelector<HTMLElement>('[data-test="table-insert-cell-0-3"]')!
      .dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }))
    document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }))
    expect(host.querySelector<HTMLElement>('[data-test="table-insert-summary"]')?.textContent).toContain('已选 4 列')
    host.querySelector<HTMLElement>('[data-test="table-insert-confirm"]')!.click()
    expect(onConfirm).toHaveBeenCalledWith(expect.objectContaining({
      columns: 4, headerRows: 2, includeSubtotal: true, includeSummary: true,
    }))
  })

  it('动态表格：预览区固定 5 行高度，标题行超过两行时溢出滚动', () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    mountTableInsertDialog(host, {
      mode: 'dynamic', initialColumns: 3, maxColumns: 20, maxHeaderRows: 10, t, onConfirm: () => {}, onCancel: () => {},
    })
    const rows = () => Array.from(host.querySelectorAll<HTMLElement>('[data-test="table-insert-preview"] [data-row-kind]'))
      .map(node => node.dataset.rowKind)
    expect(rows()).toEqual(['header', 'data', 'summary'])
    const subtotal = host.querySelector<HTMLInputElement>('[data-test="table-insert-subtotal"]')!
    subtotal.checked = true
    subtotal.dispatchEvent(new Event('change', { bubbles: true }))
    const headerInput = host.querySelector<HTMLInputElement>('[data-test="table-insert-header-rows-input"]')!
    headerInput.value = '2'
    headerInput.dispatchEvent(new Event('change', { bubbles: true }))
    expect(rows()).toEqual(['header', 'header', 'data', 'subtotal', 'summary'])
    headerInput.value = '3'
    headerInput.dispatchEvent(new Event('change', { bubbles: true }))
    expect(rows()).toEqual(['header', 'header', 'header', 'data', 'subtotal', 'summary'])

    let css = ''
    for (const rel of ['src/styles/designer.css', 'packages/canvas/src/styles/designer.css']) {
      try {
        css = readFileSync(resolve(process.cwd(), rel), 'utf8')
        break
      } catch {
        // 换下一个 cwd 基准
      }
    }
    const rule = css.match(/\.table-insert-preview\s*\{[^}]*\}/)?.[0] ?? ''
    expect(rule).toContain('height: calc(5 * var(--table-insert-preview-row-height) + 4 * var(--pd-space-4))')
    expect(rule).toContain('overflow: auto')
  })

  it('Esc 关闭走取消，不触发确认', () => {
    const onConfirm = vi.fn()
    const onCancel = vi.fn()
    const host = document.createElement('div')
    document.body.appendChild(host)
    mountTableInsertDialog(host, {
      mode: 'static', presetId: 'static', maxColumns: 20, maxRows: 100, t, onConfirm, onCancel,
    })
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(onConfirm).not.toHaveBeenCalled()
    expect(host.querySelector('.table-insert-dialog')).toBeNull()
  })
})

async function mountDesigner() {
  definePrintDesigner()
  const host = document.createElement('div')
  document.body.replaceChildren(host)
  const el = document.createElement('print-designer') as PrintDesignerElement
  host.appendChild(el)
  const store = (el as unknown as { store: DesignerStore }).store
  await frame()
  return { el, root: el.shadowRoot!, store }
}

function maxWidthOf(store: DesignerStore): number {
  const m = store.templateData.margins
  return store.paperSize.width - m.left - m.right
}

function tableElements(store: DesignerStore): RuntimeElement[] {
  return store.elements.filter(el => el.printElementType.type === 'table')
}

describe('设计器素材入口接入表格弹窗', () => {
  beforeEach(() => {
    stubStorage(); setLocale('zh-CN')
    Object.defineProperty(window, 'alert', { configurable: true, value: () => {} })
  })
  afterEach(() => document.body.replaceChildren())

  it('静态表格预设卡片：按全页宽等分生成全 header 白底矩阵', async () => {
    const { root, store } = await mountDesigner()
    const card = root.querySelector<HTMLElement>('[data-test="material-preset-static"]')!
    expect(card.querySelector('.material-label')?.textContent).toBe('静态表格')
    card.click()
    await settle()
    expect(root.querySelector('.table-insert-dialog')).not.toBeNull()
    expect(tableElements(store)).toHaveLength(0)
    root.querySelector<HTMLElement>('[data-test="table-insert-confirm"]')!.click()
    await frame()
    const tables = tableElements(store)
    expect(tables).toHaveLength(1)
    const table = tables[0]!
    const widths = table.options.tableColWidths!
    expect(widths).toHaveLength(4)
    expect(widths.reduce((s, w) => s + w, 0)).toBeCloseTo(maxWidthOf(store), 2)
    expect(table.options.tableRows).toHaveLength(4)
    expect(table.options.tableRows!.every(row => row.type === 'header')).toBe(true)
    expect(table.options.tableRows!.every(row => row.cells.every(cell => !cell.formatter))).toBe(true)
    expect(table.options.left).toBe(0)
    expect(store.selectedIds.has(table.id)).toBe(true)
  })

  it('静态表格预设拖放载荷携带 elementPreset，确认后为白底矩阵并可继续调行列与列宽', async () => {
    const { root, store } = await mountDesigner()
    const card = root.querySelector<HTMLElement>('[data-test="material-preset-static"]')!
    const setData = vi.fn()
    const drag = new Event('dragstart') as DragEvent
    Object.defineProperty(drag, 'dataTransfer', { value: { setData, effectAllowed: '' } })
    card.dispatchEvent(drag)
    expect(setData).toHaveBeenCalledWith('elementType', 'table')
    expect(setData).toHaveBeenCalledWith('elementPreset', 'static')

    const paper = root.querySelector<HTMLElement>('.hiprint-printPaper')!
    const drop = new Event('drop', { bubbles: true, cancelable: true })
    Object.defineProperties(drop, {
      dataTransfer: {
        value: {
          types: ['elementtype', 'elementpreset'],
          getData: (key: string) => key === 'elementType' ? 'table' : key === 'elementPreset' ? 'static' : '',
        },
      },
      clientX: { value: 60 },
      clientY: { value: 220 },
      ctrlKey: { value: false },
      metaKey: { value: false },
    })
    paper.dispatchEvent(drop)
    await settle()
    expect(root.querySelector('.table-insert-dialog')).not.toBeNull()
    expect(tableElements(store)).toHaveLength(0)
    root.querySelector<HTMLElement>('[data-test="table-insert-confirm"]')!.click()
    await frame()
    const table = tableElements(store)[0]!
    const rows = table.options.tableRows as TableRow[]
    expect(rows).toHaveLength(4)
    expect(rows.every(row => row.cells.length === 4 && row.type === 'header')).toBe(true)
    expect(rows[0]!.cells.every(cell => cell.backgroundColor === undefined)).toBe(true)
    expect(table.options.left).toBe(0)

    // 选中后属性台「行与列」可继续调行数/列数/均分列宽
    await settle()
    const rowInput = root.querySelector<HTMLInputElement>('[data-test="table-row-count"] input')!
    expect(rowInput.value).toBe('4')
    rowInput.value = '5'
    rowInput.dispatchEvent(new Event('change', { bubbles: true }))
    await settle()
    expect(table.options.tableRows).toHaveLength(5)
    expect(table.options.tableRows![4]!.cells.length).toBe(4)

    const colInput = root.querySelector<HTMLInputElement>('[data-test="table-col-count"] input')!
    expect(colInput.value).toBe('4')
    colInput.value = '6'
    colInput.dispatchEvent(new Event('change', { bubbles: true }))
    await settle()
    expect(table.options.tableColWidths).toHaveLength(6)
    expect(table.options.tableColWidths!.reduce((s, w) => s + w, 0)).toBeCloseTo(maxWidthOf(store), 2)

    // 先改一列宽度再均分
    const firstWidth = root.querySelector<HTMLInputElement>('[data-test="table-col-width-1"] input')!
    firstWidth.value = '20'
    firstWidth.dispatchEvent(new Event('change', { bubbles: true }))
    await settle()
    root.querySelector<HTMLElement>('[data-test="table-equal-widths"]')!.click()
    await settle()
    const widths = table.options.tableColWidths!
    expect(widths.every(w => Math.abs(w - widths[0]!) <= 0.02)).toBe(true)
  })

  it('动态表格卡片改名并可选择列数与行结构，本页小计默认不勾选', async () => {
    const { root, store } = await mountDesigner()
    const card = root.querySelector<HTMLElement>('[data-test="material-table"]')!
    expect(card.querySelector('.material-label')?.textContent).toBe('动态表格')
    card.click()
    await settle()
    expect(root.querySelector('.table-insert-dialog')).not.toBeNull()
    const subtotal = root.querySelector<HTMLInputElement>('[data-test="table-insert-subtotal"]')!
    expect(subtotal.checked).toBe(false)
    root.querySelector<HTMLElement>('[data-test="table-insert-cell-0-3"]')!
      .dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }))
    document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }))
    subtotal.checked = true
    subtotal.dispatchEvent(new Event('change', { bubbles: true }))
    root.querySelector<HTMLElement>('[data-test="table-insert-confirm"]')!.click()
    await frame()
    const table = tableElements(store)[0]!
    const rows = table.options.tableRows as TableRow[]
    expect(rows.map(row => row.type)).toEqual(['header', 'data', 'subtotal', 'summary'])
    expect(rows[0]!.cells.map(cell => cell.formatter)).toEqual(['列1', '列2', '列3', '列4'])
    expect(table.options.tableColWidths).toHaveLength(4)
    expect(table.options.tableColWidths!.reduce((s, w) => s + w, 0)).toBeCloseTo(maxWidthOf(store), 2)
    expect(table.printElementType.title).toBe('动态表格')
    expect(table.options.left).toBe(0)
    await settle()
    expect(root.querySelector('[data-test="table-row-count"]')).toBeNull()
    expect(root.querySelector('[data-test="table-col-count"]')).not.toBeNull()
    expect(root.querySelector('.property-panel')?.textContent).toContain('动态表格包含标题')
  })
})
