// 静态表格预设素材卡：底层仍是普通 table 元素，只携带预设 ID 供插入时生成固定矩阵与样式。
import { STATIC_TABLE_PRESETS } from '@worm-print-platform/core/designer'
import type { StaticTablePresetId } from '@worm-print-platform/core/designer'

export interface MaterialPresetDefinition {
  id: StaticTablePresetId
  /** 底层元素类型，拖放与点击统一按该类型创建 */
  elementType: 'table'
  labelKey: string
  icon: string
}

const PRESET_ICONS: Record<StaticTablePresetId, string> = {
  static: 'Table',
}

export const MATERIAL_PRESET_DEFINITIONS: readonly MaterialPresetDefinition[] =
  STATIC_TABLE_PRESETS.map(preset => ({
    id: preset.id,
    elementType: 'table',
    labelKey: preset.labelKey,
    icon: PRESET_ICONS[preset.id] ?? 'Table',
  }))

export function getMaterialPresetDefinition(id: string | undefined | null): MaterialPresetDefinition | undefined {
  return MATERIAL_PRESET_DEFINITIONS.find(item => item.id === id)
}
