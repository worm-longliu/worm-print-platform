// 表格预设与行列尺寸纯函数：总宽均分、静态行复制样式、动态行类型构造与列数调整。
import { beforeEach, describe, expect, it } from 'vitest'
import { setLocale } from '../../../i18n/index.js'
import type { ElementOptions, TableRow } from '../../types.js'
import {
  buildDynamicTableOptions, buildStaticTableOptions, equalizeTableColumnWidths,
  fitColumnWidthsToMax, isStaticTable, maxTableColumnCount, resizeStaticTableRows, resizeTableColumns,
  splitTableWidth,
} from '../table-presets.js'
import { createCell } from '../table-matrix.js'

function sum(values: number[]): number {
  return Math.round(values.reduce((acc, value) => acc + value, 0) * 100) / 100
}

beforeEach(() => { setLocale('zh-CN') })

describe('静态表格预设构建', () => {
  it('静态表格：4×4 全 header、白底、总宽均分到当前页宽度、行高 8mm', () => {
    const opts = buildStaticTableOptions('static', { rows: 4, cols: 4, maxWidth: 180 })
    expect(opts.tableColWidths).toEqual([45, 45, 45, 45])
    expect(sum(opts.tableColWidths!)).toBe(180)
    expect(opts.width).toBe(180)
    expect(opts.height).toBe(32)
    expect(opts.tableRows).toHaveLength(4)
    expect(opts.tableRows!.every(row => row.type === 'header' && row.height === 8)).toBe(true)
    expect(opts.tableRows!.every(row => row.cells.length === 4)).toBe(true)
    expect(opts.tableRows![0]!.cells.every(cell => !cell.formatter && !cell.backgroundColor)).toBe(true)
  })

  it('静态表格任意行列数自适应，所有单元格保持白底', () => {
    const opts = buildStaticTableOptions('static', { rows: 5, cols: 6, maxWidth: 180 })
    expect(opts.tableRows).toHaveLength(5)
    expect(opts.tableRows!.every(row => row.cells.length === 6)).toBe(true)
    expect(opts.tableRows![0]!.cells.every(cell => cell.backgroundColor === undefined)).toBe(true)
    expect(opts.tableColWidths).toEqual([30, 30, 30, 30, 30, 30])
    expect(opts.height).toBe(40)
  })

  it('小数宽度按末列吸收余数，合计严格等于总宽；超过最大列数时钳制', () => {
    expect(sum(splitTableWidth(186.2, 3))).toBe(186.2)
    const opts = buildStaticTableOptions('static', { rows: 2, cols: 99, maxWidth: 50 })
    expect(opts.tableColWidths).toHaveLength(maxTableColumnCount(50))
    expect(sum(opts.tableColWidths!)).toBe(50)
  })
})

describe('动态表格构建', () => {
  it('默认 1 行标题 + 数据行 + 汇总行，不含本页小计，列宽均分', () => {
    const opts = buildDynamicTableOptions({ columns: 4, maxWidth: 180 })
    const rows = opts.tableRows as TableRow[]
    expect(rows.map(row => row.type)).toEqual(['header', 'data', 'summary'])
    expect(rows[0]!.cells.map(cell => cell.formatter)).toEqual(['列1', '列2', '列3', '列4'])
    expect(rows[0]!.cells[0]).toMatchObject({ align: 'center', fontWeight: 'bold' })
    expect(rows[0]!.repeatOnPage).toBe(true)
    expect(opts.tableColWidths).toEqual([45, 45, 45, 45])
    expect(opts.width).toBe(180)
    expect(opts.height).toBe(24)
  })

  it('勾选本页小计、汇总行与多行标题行时按既有顺序生成', () => {
    const opts = buildDynamicTableOptions({
      columns: 3, maxWidth: 150, headerRows: 2, includeSubtotal: true, includeSummary: true,
    })
    const rows = opts.tableRows as TableRow[]
    expect(rows.map(row => row.type)).toEqual(['header', 'header', 'data', 'subtotal', 'summary'])
    expect(rows[1]!.cells.every(cell => !cell.formatter)).toBe(true)
    expect(opts.height).toBe(40)
  })

  it('取消汇总行后只剩标题行与数据行', () => {
    const rows = buildDynamicTableOptions({
      columns: 2, maxWidth: 100, includeSubtotal: false, includeSummary: false,
    }).tableRows as TableRow[]
    expect(rows.map(row => row.type)).toEqual(['header', 'data'])
  })
})

describe('列数与静态行数调整', () => {
  function staticOptions(rows: number, cols: number): ElementOptions {
    return buildStaticTableOptions('static', { rows, cols, maxWidth: 180 }) as ElementOptions
  }

  it('增加列在末尾追加，超宽自动等比压缩到可打印宽度', () => {
    const opts = staticOptions(3, 4)
    const plan = resizeTableColumns(opts, 6, 180)
    expect(plan.ok).toBe(true)
    if (!plan.ok) return
    expect(plan.tableColWidths).toHaveLength(6)
    expect(sum(plan.tableColWidths)).toBe(180)
    expect(plan.tableRows.every(row => row.cells.length === 6)).toBe(true)
  })

  it('减少列从末尾删除并保留原有列；最大列数不足时拒绝', () => {
    const opts = staticOptions(3, 4)
    const plan = resizeTableColumns(opts, 2, 180)
    expect(plan.ok).toBe(true)
    if (!plan.ok) return
    expect(plan.tableColWidths).toHaveLength(2)
    expect(plan.tableRows[0]!.cells).toHaveLength(2)
    expect(plan.tableRows[0]!.cells[0]!.backgroundColor).toBeUndefined()
    const tooMany = resizeTableColumns(opts, maxTableColumnCount(180) + 1, 180)
    expect(tooMany.ok).toBe(false)
  })

  it('静态行增加时复制上一行样式并清空内容，减少时从末尾删除', () => {
    const opts = staticOptions(4, 4)
    const baseRow = opts.tableRows![3]!
    baseRow.cells[0]!.formatter = '旧内容'
    baseRow.cells[0]!.backgroundColor = '#EAF2FB'
    const up = resizeStaticTableRows(opts, 6)
    expect(up.ok).toBe(true)
    if (!up.ok) return
    expect(up.tableRows).toHaveLength(6)
    expect(up.tableRows[5]!.cells[0]!.backgroundColor).toBe('#EAF2FB')
    expect(up.tableRows[5]!.cells[0]!.formatter).toBeUndefined()
    const down = resizeStaticTableRows({ ...opts, tableRows: up.tableRows }, 2)
    expect(down.ok).toBe(true)
    if (!down.ok) return
    expect(down.tableRows).toHaveLength(2)
  })

  it('动态表格判断与均分列宽', () => {
    const dynamic = buildDynamicTableOptions({ columns: 3, maxWidth: 150 }) as ElementOptions
    expect(isStaticTable(dynamic)).toBe(false)
    expect(resizeStaticTableRows(dynamic, 4).ok).toBe(false)
    const equal = equalizeTableColumnWidths({ ...dynamic, tableColWidths: [10, 20, 30] })
    expect(equal.ok).toBe(true)
    if (!equal.ok) return
    expect(equal.tableColWidths).toEqual([20, 20, 20])
  })

  it('列宽拟合保留最小 5mm，无法放下返回 null', () => {
    expect(fitColumnWidthsToMax([100, 1], 100)).toEqual([95, 5])
    expect(fitColumnWidthsToMax([5, 5, 5], 10)).toBeNull()
  })
})
