// 复选框（checkboxLabel，单类型兼容纯方框与带标签）的纯逻辑单点：判真、几何、OFD 安全 SVG 与标签排版。
// 出纸（html-generator）与画布（canvas shell）共用本文件，禁止任何一端再写一份坐标或线宽公式。

import { pointsToMm } from '../unit-system.js'

export type CheckboxCheckedStyle = 'check' | 'cross' | 'fill'
export type CheckboxLabelPosition = 'left' | 'right'

/** 勾选点集（viewBox 0 0 100 100）：只用 path/rect，OFD 的 SVG 子集才认。 */
export const CHECKBOX_PATHS = {
  check: 'M 20 55 L 42 76 L 80 26',
  cross: 'M 25 25 L 75 75 M 75 25 L 25 75',
} as const

/** checked 的真值字符集；其余值（含缺字段、求值失败）一律判假。 */
export const CHECKBOX_TRUTHY_VALUES: ReadonlySet<unknown> = new Set([true, 'true', 1, '1', 'Y', '是'])

export const CHECKBOX_DEFAULT_COLOR = '#333333'
export const CHECKBOX_DEFAULT_BORDER_COLOR = '#333'

export function isCheckedValue(value: unknown): boolean {
  return CHECKBOX_TRUTHY_VALUES.has(value)
}

export interface CheckboxGeometryInput {
  /** box：元素盒就是方框；label：方框恒为 height×height */
  readonly variant?: 'box' | 'label'
  readonly width: number
  readonly height: number
  /** mm */
  readonly checkedPadding: number
  /** pt */
  readonly checkedLineWidth: number
}

export type CheckboxGeometry =
  | {
      readonly ok: true
      readonly boxWidthMm: number
      readonly boxHeightMm: number
      readonly sizeMm: number
      /** viewBox 100 口径的描边宽度 */
      readonly strokeWidth: number
    }
  | {
      readonly ok: false
      readonly code: 'checkbox.degenerate-box'
      readonly message: string
    }

/**
 * 勾选区 S = 短边 - 2×内边距；线宽换算只依赖 mm/pt，不读字体度量。
 * S <= 0 时返回退化结果，调用方只画框、不画勾。
 */
export function resolveCheckboxGeometry(input: CheckboxGeometryInput): CheckboxGeometry {
  const boxWidthMm = input.variant === 'label' ? input.height : input.width
  const boxHeightMm = input.height
  const sizeMm = Math.min(boxWidthMm, boxHeightMm) - 2 * input.checkedPadding
  if (!(sizeMm > 0)) {
    return {
      ok: false,
      code: 'checkbox.degenerate-box',
      message: `内边距 ${input.checkedPadding}mm 已吃掉整个方框（短边 ${Math.min(boxWidthMm, boxHeightMm)}mm），无法绘制勾选图形`,
    }
  }
  return {
    ok: true,
    boxWidthMm,
    boxHeightMm,
    sizeMm,
    strokeWidth: (pointsToMm(input.checkedLineWidth) / sizeMm) * 100,
  }
}

export type CheckboxSvgSpec =
  | {
      readonly kind: 'path'
      readonly d: string
      readonly fill: 'none'
      readonly stroke: string
      readonly strokeWidth: number
      readonly strokeLinecap: 'round'
    }
  | {
      readonly kind: 'rect'
      readonly x: 0
      readonly y: 0
      readonly width: 100
      readonly height: 100
      readonly fill: string
    }

export interface CheckboxSvgInput {
  readonly checkedStyle?: CheckboxCheckedStyle
  readonly checkedColor?: string
  readonly strokeWidth?: number
}

/** SVG 子集规格：check/cross 用 path，fill 用 rect；描边一律走标签属性供 OFD 解析。 */
export function resolveCheckboxSvgSpec(input: CheckboxSvgInput): CheckboxSvgSpec {
  const color = input.checkedColor || CHECKBOX_DEFAULT_COLOR
  if (input.checkedStyle === 'fill') {
    return { kind: 'rect', x: 0, y: 0, width: 100, height: 100, fill: color }
  }
  const d = input.checkedStyle === 'cross' ? CHECKBOX_PATHS.cross : CHECKBOX_PATHS.check
  return {
    kind: 'path',
    d,
    fill: 'none',
    stroke: color,
    strokeWidth: input.strokeWidth ?? 0,
    strokeLinecap: 'round',
  }
}

export interface CheckboxBorderInput {
  readonly borderWidth?: number
  readonly borderStyle?: string
  readonly borderColor?: string
}

const VALID_BORDER_STYLES: ReadonlySet<string> = new Set(['solid', 'dashed', 'dotted', 'double'])

/** 与元素级边框 parseBorder 同语义：宽度有效且线型非 none 才画。 */
export function resolveCheckboxBorder(input: CheckboxBorderInput): string | undefined {
  const width = input.borderWidth
  if (typeof width !== 'number' || !Number.isFinite(width) || width <= 0) return undefined
  if (input.borderStyle === 'none') return undefined
  const style = typeof input.borderStyle === 'string' && VALID_BORDER_STYLES.has(input.borderStyle)
    ? input.borderStyle
    : 'solid'
  return `${width}pt ${style} ${input.borderColor || CHECKBOX_DEFAULT_BORDER_COLOR}`
}

export interface CheckboxBoxStyleInput extends CheckboxBorderInput {
  readonly backgroundColor?: string
  /** mm */
  readonly checkboxRadius?: number
}

export interface CheckboxBoxStyle {
  readonly border?: string
  readonly borderRadius: string
  readonly backgroundColor?: string
}

/** 方框样式：边框、圆角、背景各自独立；borderStyle:'none' 只清边框，不清背景。 */
export function resolveCheckboxBoxStyle(input: CheckboxBoxStyleInput): CheckboxBoxStyle {
  return {
    border: resolveCheckboxBorder(input),
    borderRadius: `${input.checkboxRadius ?? 0}mm`,
    backgroundColor: input.backgroundColor,
  }
}

export interface CheckboxLabelLayoutInput {
  readonly width: number
  readonly height: number
  readonly label: string
  /** mm */
  readonly labelGap?: number
  readonly labelPosition?: CheckboxLabelPosition
}

export interface CheckboxLabelLayout {
  /** mm */
  readonly boxSize: number
  /** mm；标签为空时强制 0 */
  readonly gap: number
  /** mm */
  readonly labelWidth: number
  readonly order: readonly ['box', 'label'] | readonly ['label', 'box']
}

/** 标签排版：方框恒为 height×height，标签占剩余宽度；空标签不占间距。 */
export function resolveCheckboxLabelLayout(input: CheckboxLabelLayoutInput): CheckboxLabelLayout {
  const gap = input.label.trim().length === 0 ? 0 : (input.labelGap ?? 1.5)
  return {
    boxSize: input.height,
    gap,
    labelWidth: Math.max(0, input.width - input.height - gap),
    order: input.labelPosition === 'right' ? ['label', 'box'] : ['box', 'label'],
  }
}

/**
 * 设计态是否显示勾选：字面布尔直接显示；表达式一律空框；其它字面值按真值表。
 * 与出纸不同，画布不做数据求值，避免作者看到假的勾选结果。
 */
export function resolveDesignChecked(value: unknown): boolean {
  if (typeof value === 'boolean') return value
  if (typeof value === 'string' && value.includes('{')) return false
  return isCheckedValue(value)
}
