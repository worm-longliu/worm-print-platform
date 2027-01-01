// @vitest-environment happy-dom
// 图层面板行内删除 / AI 提示词按钮（不提供图层拖动）。
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { elementPathKey } from '@worm-print-platform/core'
import type { ElementType, RuntimeElement } from '@worm-print-platform/core/designer'
import { DesignerStore } from '../../core/store'
import { FormatToolbar } from '../../core/format'
import { render } from '../../core/h'
import type { El } from '../../core/h'
import type { ShellCtx, ShellState } from '../controls'
import { layersPane } from '../panels'

function el(id: string, type: ElementType, options: Record<string, unknown> = {}): RuntimeElement {
  return { id, printElementType: { type, title: type }, options } as unknown as RuntimeElement
}

function makeStore(elements: RuntimeElement[]): DesignerStore {
  const store = new DesignerStore()
  store.loadTemplate({
    unit: 'mm', paperSize: 'A4', orientation: 'portrait',
    margins: { top: 10, right: 10, bottom: 10, left: 10 },
    header: { height: 10, elements: [] }, footer: { height: 10, elements: [] },
    elements,
  } as never)
  return store
}

function makeCtx(store: DesignerStore, expanded: string[] = []): ShellCtx & { events: Array<[string, unknown]> } {
  const state: ShellState = {
    leftTab: 'layers', leftCollapsed: false, propTab: 'page', propCollapsed: false,
    openDd: null, collapsedGroups: new Set(), renamingPage: null,
    expandedLayerPaths: new Set(expanded),
  }
  const events: Array<[string, unknown]> = []
  const ctx: ShellCtx & { events: Array<[string, unknown]> } = {
    store, format: new FormatToolbar(store), state,
    repaint: () => {}, fire: (action: string, arg?: unknown) => { events.push([action, arg]) },
    showHelp: true, isEdit: false, host: { fonts: [] }, events,
  }
  return ctx
}

function paint(ctx: ShellCtx): HTMLElement {
  const host = document.createElement('div')
  document.body.replaceChildren(host)
  render(layersPane(ctx) as El, host)
  return host
}

beforeEach(() => {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: vi.fn(async () => {}) },
  })
  Object.defineProperty(window, 'alert', { configurable: true, value: () => {} })
})
afterEach(() => {
  document.body.replaceChildren()
  Reflect.deleteProperty(navigator, 'clipboard')
})

describe('图层行内操作按钮', () => {
  it('根图层删除：只删除当前行、一条历史可撤销；行内只有删除与 AI 提示词按钮且不可拖动', () => {
    const store = makeStore([
      el('t1', 'text', { left: 10, top: 10, width: 20, height: 5 }),
      el('t2', 'text', { left: 10, top: 20, width: 20, height: 5 }),
    ])
    const ctx = makeCtx(store)
    const host = paint(ctx)
    const row = host.querySelector<HTMLElement>('[data-layer-id="t1"]')!
    expect(row.querySelector('[data-test="layer-delete"]')).toBeTruthy()
    expect(row.querySelector('[data-test="copy-layer-prompt"]')).toBeTruthy()
    expect(row.querySelector('[data-test="layer-duplicate"]')).toBeNull()
    expect(row.getAttribute('draggable')).toBeNull()
    expect(host.querySelector('[data-test="layer-root-drop"]')).toBeNull()
    row.querySelector<HTMLElement>('[data-test="layer-delete"]')!.click()
    expect(store.elements.map(e => e.id)).toEqual(['t2'])
    expect(store.selectedIds.size).toBe(0)
    store.undo()
    expect(store.elements.map(e => e.id)).toEqual(['t1', 't2'])
  })

  it('嵌套图层删除：删除子元素并保留容器', () => {
    const child = el('child', 'text', { left: 2, top: 3, width: 10, height: 4 })
    const div = el('div1', 'div', { left: 0, top: 0, width: 100, height: 40, children: [child] })
    const store = makeStore([div])
    const ctx = makeCtx(store, [elementPathKey({ rootId: 'div1', steps: [] })])
    const host = paint(ctx)
    const childRow = host.querySelector<HTMLElement>(`[data-layer-key="${elementPathKey({ rootId: 'div1', steps: [{ relation: 'children', id: 'child' }] })}"]`)!
    childRow.querySelector<HTMLElement>('[data-test="layer-delete"]')!.click()
    const liveDiv = store.elements.find(e => e.id === 'div1')!
    expect((liveDiv.options as unknown as { children: RuntimeElement[] }).children).toHaveLength(0)
    expect(store.elements).toHaveLength(1)
    store.undo()
    const restored = store.elements.find(e => e.id === 'div1')!
    expect((restored.options as unknown as { children: RuntimeElement[] }).children).toHaveLength(1)
  })

  it('锁定图层：删除按钮置为禁用态，点击提示锁定且不改模板', () => {
    const store = makeStore([el('t1', 'text', { left: 10, top: 10, width: 20, height: 5, locked: true })])
    const ctx = makeCtx(store)
    const host = paint(ctx)
    const row = host.querySelector<HTMLElement>('[data-layer-id="t1"]')!
    const del = row.querySelector<HTMLElement>('[data-test="layer-delete"]')!
    expect(del.getAttribute('aria-disabled')).toBe('true')
    del.click()
    expect(store.elements).toHaveLength(1)
    expect(ctx.events.some(([action, arg]) => action === 'scope-notice' && (arg as { key?: string })?.key === 'canvas.scopeLockedChild')).toBe(true)
  })
})
