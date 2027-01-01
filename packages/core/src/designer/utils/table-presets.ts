// 表格预设与行列尺寸调整的纯函数：设计器素材预设、插入弹窗和属性台共用。
// 约定：只生成/修改普通 table 元素的 options 片段，不引入新的元素类型或渲染语义。
import { t as tr } from '../../i18n/index.js'
import type { ElementOptions, TableCell, TableRow } from '../types.js'
import { gridEditError, gridReplacesContent } from './table-grid.js'
import { createCell, deleteCol, deleteRow, insertCol } from './table-matrix.js'

export const TABLE_DEFAULT_ROW_HEIGHT = 8
export const TABLE_DEFAULT_FONT_SIZE = 10
export const TABLE_DEFAULT_TEXT_COLOR = '#333333'
export const TABLE_DEFAULT_PADDING = 1
export const TABLE_MIN_COL_WIDTH = 5

export type StaticTablePresetId = 'static'

export interface StaticTablePresetDefinition {
  id: StaticTablePresetId
  /** 文案 key（canvas 素材台与插入弹窗共用） */
  labelKey: string
  defaultRows: number
  defaultCols: number
}

export const STATIC_TABLE_PRESETS: readonly StaticTablePresetDefinition[] = Object.freeze([
  { id: 'static', labelKey: 'tablePresets.static', defaultRows: 4, defaultCols: 4 },
])

export function getStaticTablePreset(id: string | undefined | null): StaticTablePresetDefinition | undefined {
  return STATIC_TABLE_PRESETS.find(item => item.id === id)
}

export interface StaticTableBuildOptions {
  rows: number
  cols: number
  maxWidth: number
}

export interface DynamicTableBuildOptions {
  columns: number
  maxWidth: number
  /** 标题行数，默认 1 */
  headerRows?: number
  /** 是否包含「本页小计」行，默认不包含 */
  includeSubtotal?: boolean
  /** 是否包含「汇总行」，默认包含 */
  includeSummary?: boolean
}

export type TableResizePlan =
  | { ok: true; tableRows: TableRow[]; tableColWidths: number[]; replacesGridContent: boolean }
  | { ok: false; error: string }

let rowSeq = 0
function createRowId(): string {
  rowSeq += 1
  return `row-${Date.now().toString(36)}-${rowSeq}`
}

function clampCount(value: number, fallback = 1): number {
  if (!Number.isFinite(value)) return fallback
  return Math.max(1, Math.floor(value))
}

/** 当前页可打印宽度内，按单列最小 5mm 计算的最大列数 */
export function maxTableColumnCount(maxWidth: number): number {
  if (!Number.isFinite(maxWidth) || maxWidth <= 0) return 1
  return Math.max(1, Math.floor((maxWidth + 1e-6) / TABLE_MIN_COL_WIDTH))
}

/** 按总宽均分列宽：保留两位小数，余数归入末列，保证合计等于总宽 */
export function splitTableWidth(totalWidth: number, columns: number): number[] {
  const count = clampCount(columns)
  const totalCents = Math.round((Number.isFinite(totalWidth) ? Math.max(0, totalWidth) : 0) * 100)
  const baseCents = Math.floor(totalCents / count)
  const remainder = totalCents - baseCents * count
  return Array.from({ length: count }, (_, index) => (baseCents + (index < remainder ? 1 : 0)) / 100)
}

/** 超宽时等比压缩列宽到 maxWidth 内；单列不低于 5mm，放不下返回 null */
export function fitColumnWidthsToMax(
  widths: readonly number[], maxWidth: number, minWidth = TABLE_MIN_COL_WIDTH,
): number[] | null {
  const count = widths.length
  if (!count) return []
  const total = widths.reduce((sum, width) => sum + width, 0)
  if (total <= maxWidth + 1e-6) return widths.map(width => Math.round(width * 100) / 100)
  if (count * minWidth > maxWidth + 1e-6) return null
  let scaled = widths.map(width => width * maxWidth / total)
  for (let pass = 0; pass < count + 2; pass++) {
    const clamped = scaled.map(width => Math.max(minWidth, width))
    const sum = clamped.reduce((acc, width) => acc + width, 0)
    const excess = clamped.map(width => Math.max(0, width - minWidth))
    const excessTotal = excess.reduce((acc, width) => acc + width, 0)
    if (Math.abs(sum - maxWidth) < 1e-6 || excessTotal <= 1e-9) {
      scaled = clamped
      break
    }
    if (sum > maxWidth) {
      const reduce = sum - maxWidth
      scaled = clamped.map((width, index) => width - (excess[index]! / excessTotal) * reduce)
    } else {
      const add = maxWidth - sum
      scaled = clamped.map(width => width + (width / sum) * add)
    }
  }
  const rounded = scaled.map(width => Math.round(width * 100) / 100)
  let diff = Math.round((maxWidth - rounded.reduce((sum, width) => sum + width, 0)) * 100) / 100
  if (Math.abs(diff) > 0) {
    let target = 0
    for (let i = 1; i < count; i++) {
      if (rounded[i]! > rounded[target]!) target = i
    }
    rounded[target] = Math.round((rounded[target]! + diff) * 100) / 100
    diff = 0
  }
  return rounded.every(width => width >= minWidth - 1e-6) ? rounded : null
}

/** 全表所有行均为 header 即静态表格（预设与手工转静态的表格） */
export function isStaticTable(options: Pick<ElementOptions, 'tableRows'>): boolean {
  const rows = options.tableRows ?? []
  return rows.length > 0 && rows.every(row => row.type === 'header')
}

function baseTableOptions(rows: TableRow[], widths: number[]): Partial<ElementOptions> {
  const height = rows.reduce((sum, row) => sum + row.height, 0)
  return {
    width: widths.reduce((sum, width) => sum + width, 0),
    height,
    tableMode: 'dynamic',
    tableRows: rows,
    tableColWidths: widths,
    tableDefaultFontSize: TABLE_DEFAULT_FONT_SIZE,
    tableDefaultColor: TABLE_DEFAULT_TEXT_COLOR,
    tableDefaultPadding: TABLE_DEFAULT_PADDING,
    fields: [],
    tablePagination: { enabled: true },
  }
}

export function buildStaticTableRows(
  _presetId: StaticTablePresetId, rows: number, cols: number,
): TableRow[] {
  const rowCount = Math.min(100, clampCount(rows))
  const colCount = Math.max(1, Math.floor(Number.isFinite(cols) ? cols : 1))
  return Array.from({ length: rowCount }, () => ({
    id: createRowId(),
    type: 'header' as const,
    height: TABLE_DEFAULT_ROW_HEIGHT,
    cells: Array.from({ length: colCount }, () => createCell()),
  }))
}

/** 生成静态表格预设 options 片段：总宽等于 maxWidth，列宽均分，行高默认 8mm */
export function buildStaticTableOptions(
  presetId: StaticTablePresetId, opts: StaticTableBuildOptions,
): Partial<ElementOptions> {
  const preset = getStaticTablePreset(presetId) ?? STATIC_TABLE_PRESETS[0]!
  const maxWidth = Math.max(TABLE_MIN_COL_WIDTH, Number.isFinite(opts.maxWidth) ? opts.maxWidth : 150)
  const cols = Math.min(maxTableColumnCount(maxWidth), clampCount(opts.cols, preset.defaultCols))
  const widths = splitTableWidth(maxWidth, cols)
  const rows = buildStaticTableRows(preset.id, clampCount(opts.rows, preset.defaultRows), cols)
  return baseTableOptions(rows, widths)
}

/** 生成动态表格 options 片段：用户选列数与行结构，列宽按可打印宽度均分 */
export function buildDynamicTableOptions(opts: DynamicTableBuildOptions): Partial<ElementOptions> {
  const maxWidth = Math.max(TABLE_MIN_COL_WIDTH, Number.isFinite(opts.maxWidth) ? opts.maxWidth : 150)
  const columns = Math.min(maxTableColumnCount(maxWidth), clampCount(opts.columns, 3))
  const headerRows = Math.min(10, clampCount(opts.headerRows ?? 1, 1))
  const widths = splitTableWidth(maxWidth, columns)
  const rows: TableRow[] = []
  for (let h = 0; h < headerRows; h++) {
    rows.push({
      id: createRowId(),
      type: 'header',
      height: TABLE_DEFAULT_ROW_HEIGHT,
      repeatOnPage: true,
      cells: Array.from({ length: columns }, (_, column) => createCell({
        ...(h === 0 ? { formatter: tr('table.defaultHeader', { index: column + 1 }) } : {}),
        align: 'center',
        fontWeight: 'bold',
      })),
    })
  }
  rows.push({
    id: createRowId(),
    type: 'data',
    height: TABLE_DEFAULT_ROW_HEIGHT,
    cells: Array.from({ length: columns }, () => createCell()),
  })
  if (opts.includeSubtotal === true) {
    rows.push({
      id: createRowId(),
      type: 'subtotal',
      height: TABLE_DEFAULT_ROW_HEIGHT,
      cells: Array.from({ length: columns }, () => createCell()),
    })
  }
  if (opts.includeSummary !== false) {
    rows.push({
      id: createRowId(),
      type: 'summary',
      height: TABLE_DEFAULT_ROW_HEIGHT,
      cells: Array.from({ length: columns }, () => createCell()),
    })
  }
  return baseTableOptions(rows, widths)
}

function cloneRows(rows: readonly TableRow[]): TableRow[] {
  return JSON.parse(JSON.stringify(rows)) as TableRow[]
}

function pickCellStyle(cell: Partial<TableCell>): Partial<TableCell> {
  const style: Partial<TableCell> = {}
  const keys = [
    'align', 'valign', 'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'textDecoration',
    'opacity', 'color', 'backgroundColor', 'padding', 'wordWrap', 'textFit', 'shrinkMinFontSize',
  ] as const
  for (const key of keys) {
    if (cell[key] !== undefined) {
      ;(style as Record<string, unknown>)[key] = cell[key]
    }
  }
  if (cell.borders) style.borders = JSON.parse(JSON.stringify(cell.borders))
  return style
}

/** 调整表格列数：末尾增删列；增加列时超宽则等比压缩到可打印宽度内，复用网格校验 */
export function resizeTableColumns(
  options: ElementOptions, targetCount: number, maxWidth: number,
): TableResizePlan {
  const srcRows = options.tableRows ?? []
  const srcCols = options.tableColWidths ?? []
  if (!srcRows.length || !srcCols.length) return { ok: false, error: tr('table.insertUnavailable') }
  const count = Math.max(1, Math.floor(targetCount))
  const maxColumns = maxTableColumnCount(maxWidth)
  if (count > maxColumns) return { ok: false, error: tr('tablePresets.maxColumns', { v0: maxColumns }) }
  const rows = cloneRows(srcRows)
  const cols = [...srcCols]
  if (count < cols.length) {
    while (cols.length > count) {
      const error = deleteCol(rows, cols, cols.length - 1)
      if (error) return { ok: false, error }
    }
  } else {
    while (cols.length < count) {
      insertCol(rows, cols, cols.length - 1, 'right')
    }
    if (cols.length > srcCols.length) {
      const fitted = fitColumnWidthsToMax(cols, maxWidth)
      if (!fitted) return { ok: false, error: tr('tablePresets.maxColumns', { v0: maxColumns }) }
      for (let i = 0; i < cols.length; i++) cols[i] = fitted[i]!
    }
  }
  const draft = { ...options, tableRows: rows, tableColWidths: cols }
  const error = gridEditError(draft)
  if (error) return { ok: false, error }
  return {
    ok: true,
    tableRows: rows,
    tableColWidths: cols,
    replacesGridContent: gridReplacesContent(draft),
  }
}

/** 调整静态表格行数：末尾增删行；新增行继承上一行的边框、底色、对齐与字体样式，清空内容 */
export function resizeStaticTableRows(options: ElementOptions, targetCount: number): TableResizePlan {
  const srcRows = options.tableRows ?? []
  const cols = [...(options.tableColWidths ?? [])]
  if (!srcRows.length || !cols.length) return { ok: false, error: tr('table.insertUnavailable') }
  if (!isStaticTable(options)) return { ok: false, error: tr('tablePresets.staticOnly') }
  const count = Math.min(100, Math.max(1, Math.floor(targetCount)))
  const rows = cloneRows(srcRows)
  while (rows.length > count) {
    const error = deleteRow(rows, rows.length - 1)
    if (error) return { ok: false, error }
  }
  while (rows.length < count) {
    const prev = rows[rows.length - 1]!
    rows.push({
      id: createRowId(),
      type: prev.type,
      height: prev.height,
      ...(prev.repeatOnPage !== undefined ? { repeatOnPage: prev.repeatOnPage } : {}),
      cells: cols.map((_, column) => createCell(pickCellStyle(prev.cells[column] ?? {}))),
    })
  }
  const draft = { ...options, tableRows: rows, tableColWidths: cols }
  const error = gridEditError(draft)
  if (error) return { ok: false, error }
  return { ok: true, tableRows: rows, tableColWidths: cols, replacesGridContent: false }
}

/** 将当前总宽按列数均分 */
export function equalizeTableColumnWidths(options: ElementOptions): TableResizePlan {
  const rowsIn = options.tableRows ?? []
  const colsIn = options.tableColWidths ?? []
  if (!rowsIn.length || !colsIn.length) return { ok: false, error: tr('table.insertUnavailable') }
  const total = colsIn.reduce((sum, width) => sum + width, 0)
  const tableColWidths = splitTableWidth(total, colsIn.length)
  return { ok: true, tableRows: cloneRows(rowsIn), tableColWidths, replacesGridContent: false }
}
