// 表格插入弹窗：静态表格预设选行列（鼠标拖选网格），动态表格选列数与行结构（实时预览）。
// 与表达式编辑器同一范式：挂到 shadow root、由打开方持有卸载函数；不改模板直到点击「插入」。
import type { Translate } from '@worm-print-platform/core/i18n'
import type { StaticTablePresetId } from '@worm-print-platform/core/designer'
import { h, render, clear } from '../core/h'
import type { El } from '../core/h'

export interface TableInsertDialogValues {
  columns: number
  rows: number
  headerRows: number
  includeSubtotal: boolean
  includeSummary: boolean
}

export interface TableInsertDialogOptions {
  mode: 'static' | 'dynamic'
  presetId?: StaticTablePresetId
  initialColumns?: number
  initialRows?: number
  initialHeaderRows?: number
  maxColumns: number
  maxRows?: number
  maxHeaderRows?: number
  t: Translate
  onConfirm: (values: TableInsertDialogValues) => void
  onCancel: () => void
}

const GRID_SIZE = 8

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min
  return Math.max(min, Math.min(max, Math.floor(value)))
}

function numericField(
  t: Translate, testId: string, label: string, value: number, min: number, max: number,
): El {
  return h('div', { class: 'table-insert-field' }, [
    h('span', { class: 'table-insert-field-label', text: label }),
    h('div', { class: 'pd-stepper' }, [
      h('button', {
        type: 'button', class: 'pd-step-btn pd-step-minus', text: '−',
        'aria-label': t('tableInsert.decrease'), dataset: { test: `${testId}-minus` },
      }),
      h('input', {
        class: 'pd-input pd-step-input', type: 'number', min, max, step: '1', value: String(value),
        'aria-label': label, dataset: { test: `${testId}-input` },
      }),
      h('button', {
        type: 'button', class: 'pd-step-btn pd-step-plus', text: '+',
        'aria-label': t('tableInsert.increase'), dataset: { test: `${testId}-plus` },
      }),
    ]),
  ])
}

function checkboxField(testId: string, label: string, checked: boolean): El {
  return h('label', { class: 'table-insert-check' }, [
    h('input', {
      type: 'checkbox', checked, dataset: { test: testId }, 'aria-label': label,
    }),
    h('span', { text: label }),
  ])
}

/**
 * 挂载表格插入弹窗并返回卸载函数。
 * 弹窗独立挂在 shadow root 上（.designer-container 兄弟节点），不受外壳整树重绘影响。
 */
export function mountTableInsertDialog(
  parent: Element | ShadowRoot, opts: TableInsertDialogOptions,
): () => void {
  const t = opts.t
  const isStatic = opts.mode === 'static'
  const maxColumns = Math.max(1, Math.floor(opts.maxColumns))
  const maxRows = Math.max(1, Math.floor(opts.maxRows ?? 100))
  const maxHeaderRows = Math.max(1, Math.floor(opts.maxHeaderRows ?? 10))
  const gridColumns = Math.min(GRID_SIZE, maxColumns)
  const gridRows = isStatic ? Math.min(GRID_SIZE, maxRows) : 1

  const state: TableInsertDialogValues = {
    columns: clampInt(opts.initialColumns ?? (isStatic ? 4 : 3), 1, maxColumns),
    rows: clampInt(opts.initialRows ?? (isStatic ? 4 : 3), 1, maxRows),
    headerRows: clampInt(opts.initialHeaderRows ?? 1, 1, maxHeaderRows),
    includeSubtotal: false,
    includeSummary: true,
  }

  let dragging = false
  let closed = false

  const overlay = h('div', {
    class: 'pd-dialog-overlay table-insert-overlay',
    tabindex: '-1',
    onClick: (ev: MouseEvent) => { if (ev.target === ev.currentTarget) close(false) },
  }, [
    h('section', {
      class: `pd-dialog table-insert-dialog${isStatic ? ' is-static' : ' is-dynamic'}`,
      role: 'dialog',
      'aria-modal': 'true',
      'aria-labelledby': 'table-insert-title',
      tabindex: '-1',
    }, [
      h('header', { class: 'pd-dialog-header' }, [
        h('strong', { id: 'table-insert-title', text: t(isStatic ? 'tableInsert.titleStatic' : 'tableInsert.titleDynamic') }),
        h('button', {
          type: 'button', class: 'pd-close', 'aria-label': t('tableInsert.close'),
          dataset: { test: 'table-insert-close' }, text: '×', onClick: () => close(false),
        }),
      ]),
      h('div', { class: 'table-insert-body' }, [
        h('div', { class: 'table-insert-controls' }, [
          numericField(t, 'table-insert-columns', t('tableInsert.columns'), state.columns, 1, maxColumns),
          isStatic
            ? numericField(t, 'table-insert-rows', t('tableInsert.rows'), state.rows, 1, maxRows)
            : numericField(t, 'table-insert-header-rows', t('tableInsert.headerRows'), state.headerRows, 1, maxHeaderRows),
        ]),
        h('div', { class: 'table-insert-hint', text: t(isStatic ? 'tableInsert.dragHint' : 'tableInsert.dragColumnHint') }),
        buildGrid(),
        isStatic ? '' : buildDynamicOptions(),
        h('div', { class: 'table-insert-summary', dataset: { test: 'table-insert-summary' } }),
      ]),
      h('footer', { class: 'pd-dialog-footer' }, [
        h('button', {
          type: 'button', class: 'pd-button', text: t('tableInsert.cancel'),
          dataset: { test: 'table-insert-cancel' }, onClick: () => close(false),
        }),
        h('button', {
          type: 'button', class: 'pd-button primary', text: t('tableInsert.confirm'),
          dataset: { test: 'table-insert-confirm' }, onClick: () => close(true),
        }),
      ]),
    ]),
  ])

  function buildGrid(): El {
    const children: unknown[] = []
    if (isStatic) {
      children.push(h('span', { class: 'table-insert-corner' }))
      for (let c = 0; c < gridColumns; c++) {
        children.push(h('span', {
          class: 'table-insert-index', dataset: { test: `table-insert-col-head-${c + 1}`, colHead: String(c) },
          text: String(c + 1),
        }))
      }
      for (let r = 0; r < gridRows; r++) {
        children.push(h('span', {
          class: 'table-insert-index', dataset: { test: `table-insert-row-head-${r + 1}`, rowHead: String(r) },
          text: String(r + 1),
        }))
        for (let c = 0; c < gridColumns; c++) {
          children.push(cellNode(r, c))
        }
      }
    } else {
      for (let c = 0; c < gridColumns; c++) children.push(cellNode(0, c))
    }
    const columnsStyle = isStatic ? `28px repeat(${gridColumns}, 28px)` : `repeat(${gridColumns}, 28px)`
    return h('div', {
      class: `table-insert-grid${isStatic ? ' is-static' : ' is-columns'}`,
      style: { gridTemplateColumns: columnsStyle },
      dataset: { test: isStatic ? 'table-insert-grid' : 'table-insert-column-grid' },
    }, children)
  }

  function cellNode(r: number, c: number): El {
    return h('button', {
      type: 'button', class: 'table-insert-cell',
      dataset: { r: String(r), c: String(c), test: `table-insert-cell-${r}-${c}` },
      'aria-label': `${r + 1} × ${c + 1}`,
      onMousedown: (ev: MouseEvent) => {
        ev.preventDefault()
        dragging = true
        selectCell(r, c)
      },
      onMouseover: () => {
        if (dragging) selectCell(r, c)
      },
      onDragstart: (ev: Event) => ev.preventDefault(),
    })
  }

  function selectCell(r: number, c: number): void {
    if (closed) return
    state.columns = clampInt(c + 1, 1, maxColumns)
    if (isStatic) state.rows = clampInt(r + 1, 1, maxRows)
    sync()
  }

  function buildDynamicOptions(): El {
    return h('div', { class: 'table-insert-options' }, [
      h('div', { class: 'table-insert-options-title', text: t('tableInsert.rowStructure') }),
      h('div', { class: 'table-insert-preview', dataset: { test: 'table-insert-preview' } }),
      checkboxField('table-insert-subtotal', t('tableInsert.includeSubtotal'), state.includeSubtotal),
      checkboxField('table-insert-summary-row', t('tableInsert.includeSummary'), state.includeSummary),
    ])
  }

  const node = render(overlay, parent) as HTMLElement

  const q = <T extends HTMLElement>(selector: string): T | null =>
    node.querySelector<T>(selector)

  function setInput(testId: string, value: number): void {
    const input = q<HTMLInputElement>(`[data-test="${testId}-input"]`)
    if (input) input.value = String(value)
  }

  function updatePreview(): void {
    const preview = q<HTMLElement>('[data-test="table-insert-preview"]')
    if (!preview) return
    clear(preview)
    const rows: { label: string; kind: 'header' | 'data' | 'subtotal' | 'summary'; firstRow: boolean }[] = []
    for (let i = 0; i < state.headerRows; i++) {
      rows.push({ label: t('tableInsert.rowHeader'), kind: 'header', firstRow: i === 0 })
    }
    rows.push({ label: t('tableInsert.rowData'), kind: 'data', firstRow: false })
    if (state.includeSubtotal) rows.push({ label: t('tableInsert.rowSubtotal'), kind: 'subtotal', firstRow: false })
    if (state.includeSummary) rows.push({ label: t('tableInsert.rowSummary'), kind: 'summary', firstRow: false })
    for (const row of rows) {
      const cells: El[] = []
      for (let c = 0; c < state.columns; c++) {
        const text = row.kind === 'header' && row.firstRow
          ? t('table.defaultHeader', { index: c + 1 })
          : ''
        cells.push(h('span', {
          class: `table-insert-preview-cell${row.kind === 'header' ? ' is-header' : ''}`,
          text,
        }))
      }
      render(h('div', { class: 'table-insert-preview-row', dataset: { rowKind: row.kind } }, [
        h('div', { class: 'table-insert-preview-cells' }, cells),
        h('span', { class: 'table-insert-preview-label', text: row.label }),
      ]), preview)
    }
  }

  function sync(): void {
    setInput('table-insert-columns', state.columns)
    if (isStatic) setInput('table-insert-rows', state.rows)
    else setInput('table-insert-header-rows', state.headerRows)
    const minus = q<HTMLButtonElement>('[data-test="table-insert-columns-minus"]')
    const plus = q<HTMLButtonElement>('[data-test="table-insert-columns-plus"]')
    if (minus) minus.disabled = state.columns <= 1
    if (plus) plus.disabled = state.columns >= maxColumns
    if (isStatic) {
      const rowMinus = q<HTMLButtonElement>('[data-test="table-insert-rows-minus"]')
      const rowPlus = q<HTMLButtonElement>('[data-test="table-insert-rows-plus"]')
      if (rowMinus) rowMinus.disabled = state.rows <= 1
      if (rowPlus) rowPlus.disabled = state.rows >= maxRows
    } else {
      const hMinus = q<HTMLButtonElement>('[data-test="table-insert-header-rows-minus"]')
      const hPlus = q<HTMLButtonElement>('[data-test="table-insert-header-rows-plus"]')
      if (hMinus) hMinus.disabled = state.headerRows <= 1
      if (hPlus) hPlus.disabled = state.headerRows >= maxHeaderRows
    }
    node.querySelectorAll<HTMLElement>('.table-insert-cell').forEach((cell) => {
      const r = Number(cell.dataset.r ?? 0)
      const c = Number(cell.dataset.c ?? 0)
      const selected = c < state.columns && (!isStatic || r < state.rows)
      cell.classList.toggle('is-selected', selected)
    })
    node.querySelectorAll<HTMLElement>('[data-col-head]').forEach((head) => {
      const c = Number(head.dataset.colHead ?? -1)
      head.classList.toggle('is-selected', c < state.columns)
    })
    node.querySelectorAll<HTMLElement>('[data-row-head]').forEach((head) => {
      const r = Number(head.dataset.rowHead ?? -1)
      head.classList.toggle('is-selected', r < state.rows)
    })
    if (!isStatic) {
      const subtotal = q<HTMLInputElement>('[data-test="table-insert-subtotal"]')
      const summaryRow = q<HTMLInputElement>('[data-test="table-insert-summary-row"]')
      if (subtotal) subtotal.checked = state.includeSubtotal
      if (summaryRow) summaryRow.checked = state.includeSummary
      updatePreview()
    }
    const summary = q<HTMLElement>('[data-test="table-insert-summary"]')
    if (summary) {
      if (isStatic) summary.textContent = t('tableInsert.selected', { v0: state.columns, v1: state.rows })
      else {
        const rowCount = state.headerRows + 1 + (state.includeSubtotal ? 1 : 0) + (state.includeSummary ? 1 : 0)
        summary.textContent = `${t('tableInsert.selectedColumns', { v0: state.columns })} · ${t('tableInsert.summaryCount', { v0: rowCount })}`
      }
    }
  }

  function bindNumberControl(testId: string, key: 'columns' | 'rows' | 'headerRows', min: number, max: number): void {
    const input = q<HTMLInputElement>(`[data-test="${testId}-input"]`)
    const minus = q<HTMLButtonElement>(`[data-test="${testId}-minus"]`)
    const plus = q<HTMLButtonElement>(`[data-test="${testId}-plus"]`)
    const commit = (value: number): void => {
      state[key] = clampInt(value, min, max)
      sync()
    }
    minus?.addEventListener('click', () => commit(state[key] - 1))
    plus?.addEventListener('click', () => commit(state[key] + 1))
    input?.addEventListener('change', () => commit(Number(input.value)))
  }

  bindNumberControl('table-insert-columns', 'columns', 1, maxColumns)
  if (isStatic) bindNumberControl('table-insert-rows', 'rows', 1, maxRows)
  else bindNumberControl('table-insert-header-rows', 'headerRows', 1, maxHeaderRows)
  if (!isStatic) {
    q<HTMLInputElement>('[data-test="table-insert-subtotal"]')?.addEventListener('change', (ev) => {
      state.includeSubtotal = (ev.target as HTMLInputElement).checked
      sync()
    })
    q<HTMLInputElement>('[data-test="table-insert-summary-row"]')?.addEventListener('change', (ev) => {
      state.includeSummary = (ev.target as HTMLInputElement).checked
      sync()
    })
  }

  const onDocMouseUp = (): void => { dragging = false }
  document.addEventListener('mouseup', onDocMouseUp)
  const onDocKeydown = (ev: KeyboardEvent): void => {
    if (ev.key !== 'Escape') return
    ev.preventDefault()
    ev.stopPropagation()
    close(false)
  }
  document.addEventListener('keydown', onDocKeydown, true)

  function close(confirm: boolean): void {
    if (closed) return
    closed = true
    document.removeEventListener('mouseup', onDocMouseUp)
    document.removeEventListener('keydown', onDocKeydown, true)
    node.remove()
    if (confirm) opts.onConfirm({ ...state })
    else opts.onCancel()
  }

  sync()
  ;(node.querySelector<HTMLElement>('.table-insert-dialog'))?.focus()
  return () => {
    if (closed) return
    closed = true
    document.removeEventListener('mouseup', onDocMouseUp)
    document.removeEventListener('keydown', onDocKeydown, true)
    node.remove()
  }
}
