# 规则引擎驱动的页面显隐与流式排版 — 技术设计方案与分阶段实施计划

- 日期：2026-12-29
- 基线提交：`master` @ `985e3f7`
- 对应需求：`docs/superpowers/specs/2026-12-29-rule-engine-flow-layout-requirements.md`（R1–R11，D1–D24）
- 状态：已按评审口径更新，待确认后按 M1–M5 分阶段实施

---

## 一、现状盘点与核心设计原则

基于 `master @ 985e3f7` 源码，本仓现状如下：

1. **页面级可见性**：`packages/core/src/print/page-visibility.ts` 已实现两阶段页面显隐求值、`NO_PRINTABLE_PAGE` 三端错误传递与设计器「规则页签 → 页面规则 / 关键元素」UI；现有历史实现允许页面规则引用 `pageIndex` / `totalPages`，新代际按本方案收紧。
2. **容器布局**：`packages/core/src/render/html-container.ts` 中 `div` 当前恒走 `layoutDivItems` 网格/行列排布，没有绝对定位模式；`cell` 通过 `childLayout: 'absolute' | 'flow'` 支持绝对定位与单轴流式。`div` 现有 `direction/columns/gapX/gapY/wrap/fixedColumns/fixedRows/paginationMode` 字段不能在流式模式下继续生效。
3. **共享可切页块内核**：`packages/core/src/render/paged-block.ts`（`planPagedBlockSlices`）已抽取表格与动态容器的预算/行组切片逻辑，可用于流式项边界分页与表格按行跨页。
4. **现有编组与同页能力**：非表格元素已有 `pagination.keepWithNext`；顶层绝对定位元素已有 `options.groupId` 显式编组，顶层分页引擎已支持整组同页。流式容器尚未接入同页组。
5. **旧动态收缩**：`pipeline.ts` 在单份与多页渲染中调用 `compactDynamicLayout`，会把同列带 `dynamic`/`rules` 的元素在隐藏后自动上移；这是历史代际行为，与新代际“仅流式容器补位”冲突，需要代际隔离。
6. **静态可见性**：设计器写入的 `options.visible === false` 当前未在渲染端拦截；本方案统一为初始隐藏。
7. **流式项数据源**：`bindDivElement` 对带 `dataSource` 的 `div` 按一次循环迭代组成一个逻辑项；本方案在此基础上明确流式容器内循环实例的拆项规则。

### 核心架构原则

- **单向分层**：流式排版、同页组、溢出/超高检测、空白页判定全部在 `packages/core` 纯 TS 同构实现；`canvas` 只消费 core 算法与交互状态；`render`、`client` 只做错误码映射。
- **单位铁律**：模型与布局输出使用 `mm` 作坐标、宽高、间距、内边距单位，`pt` 作字号、线宽单位，禁止 `px`；画布 DOM 测量经 `packages/core/src/unit-system.ts` 换算回 `mm`。
- **不动现有容器语义**：`div` 关闭流式回到原有网格/行列布局；`cell` 继续使用 `childLayout`；不新增流式容器元素类型，不批量改写存量模板。
- **代际兼容**：`flowLayout` 只能用于声明 `dataSourceVersion: 2` 的新代际模板；历史模板保留旧 `compactDynamicLayout` 与页面级页码规则兼容路径。
- **单一规则语法**：继续复用 `options.rules` 与 `page.rules`，不新增第二套规则语言。新代际页面级规则与正文流式项禁止引用 `pageIndex` / `totalPages`。

---

## 二、数据模型与契约设计（R2、R3、R9）

### 2.1 流式布局配置

在 `div` 的 `options` 上新增可选字段 **`flowLayout`**；`cell` 不新增独立流式开关，沿用现有 `childLayout: 'flow'`：

```ts
export type ContainerFlowMode = 'singlePage' | 'autoPaginate'
export type ContainerFlowAlign = 'left' | 'center' | 'right'

export interface ContainerFlowLayout {
  /** 是否开启流式布局；缺省或 false 保持 div 原网格/行列布局 */
  enabled: boolean
  /** 单页流式（默认）| 自动跨页续排 */
  mode?: ContainerFlowMode
  /** 相邻可见流式项之间的统一纵向间距（mm，>= 0，默认 0） */
  gap?: number
  /** 流式项在容器可用宽度内的水平对齐（默认 'left'） */
  align?: ContainerFlowAlign
}
```

`PaginationConfig` 扩展：

```ts
export interface PaginationConfig {
  pageable: boolean
  keepWithNext: boolean
  /** 仅自动跨页流式容器内同页组首项有效：组前强制另起一页 */
  breakBefore?: boolean
}
```

**字段语义与约束**：

| 字段 / 场景 | 规则 |
| --- | --- |
| `flowLayout` 所在元素 | 仅允许 `div`；`cell` 配置 `flowLayout` 契约报错，只能使用 `childLayout: 'flow'` |
| `flowLayout` 与 `dataSourceVersion` | 使用 `flowLayout` 必须声明 `dataSourceVersion: 2` |
| `flowLayout.enabled !== true` | 保持现有 `div` 网格/行列布局，存量行为不变；不会恢复为绝对定位 |
| `flowLayout.enabled === true` | `mode` 默认 `singlePage`，`gap` 默认 `0`，`align` 默认 `left`；`div` 放开直接子元素类型约束，允许全部内置元素与容器 |
| 与现有 `div` 布局字段互斥 | 开启 `flowLayout` 时，`direction/columns/wrap/gapX/gapY/fixedColumns/fixedRows/paginationMode` 均不得配置；契约报错 `FLOW_CONFLICT_CONTAINER_LAYOUT` |
| 自动跨页作用域 | `mode: 'autoPaginate'` 仅允许页面顶层正文 `div`；页眉、页脚、嵌套流式容器、`cell`、表格单元格内的 `div` 仅允许 `singlePage` |
| 自动跨页位置 | `autoPaginate` 容器必须是所属设计页最后一个非固定正文块；页眉、页脚、`fixed` 与 `repeatOnEveryPage` 元素不计入该限制 |
| `cell` | 仅支持单页流式；通过现有 `childLayout: 'flow'`、`direction: 'column'`、`gapY` 与现有对齐字段表达，不新增第二套 `flowLayout` |
| `pagination.keepWithNext` | 用于流式项同页组链：连续可见流式项中，除组尾外均设 `true`，形成不可拆到两页的同页组；沿用现有字段 |
| `pagination.breakBefore` | 仅允许出现在自动跨页流式容器同页组的首项；表示整组从新页开始；单页流式、非流式元素配置时报错 |
| 独立分页符 | 不新增 `pageBreak` 元素类型；分页控制统一由同页组与 `breakBefore` 表达 |

### 2.2 流式项展开与顺序

- 流式项顺序严格以流式容器的直接子元素列表顺序为准，`flowLayout` 模式下不按 `top`/`left` 排序。
- 静态直接子元素：一个子元素一个流式项。
- 带 `dataSource` 的循环子容器（`div`）：绑定后按数据实例展开为多个流式项，每个实例独立参与规则显隐、补位与分页。
- 流式容器自身配置 `dataSource` 时：每个数据项作为一个流式项，其内部子元素保持该循环容器原有的内部布局口径。
- `table`、`flowList`：整项参与外层流式队列；其内部数据源、行、单元格不向父级流式队列展开，内部行/单元格显隐只影响自身测量高度。
- 嵌套流式容器：先完成内部单页流式排布，汇总高度后作为一个流式项参与外层排布。

### 2.3 坐标、宽度与关闭恢复

- 开启 `flowLayout` 时，**不覆盖**流式项原有的 `options.left` / `options.top`；运行时与画布通过 `computeFlowLayout(container, ctx)` 产出派生坐标 `renderLeft/renderTop/renderWidth/renderHeight`。
- 流式模式下：
  - 拖拽调序：重排 `div.options.children` 数组顺序，不改子项 `left/top`；
  - 拖拽调宽：更新子项 `options.width`，受容器可用宽度约束；
  - 容器高度：由流式内容自动计算，不写回或覆盖原有 `options.height` 作为持久化高度。
- 关闭 `flowLayout`：`div` 回到现有网格/行列布局，原 `left/top` 与旧网格字段从未被删除；`cell` 回到原 `childLayout: 'absolute'` 绝对定位。用户在流式态主动修改的子项顺序与宽度保留，可用于 `store.undo()` / `redo()`。
- 维护不变量：同一流式容器内相邻可见流式项边界不得相交；负边距等导致相交的配置按 `FLOW_ITEM_OVERLAP_CONFIG` 阻断。

### 2.4 契约校验（`packages/contract`）

1. `flowLayoutSchema`：`enabled: z.boolean()`、`mode: z.enum(['singlePage', 'autoPaginate']).optional()`、`gap: z.number().finite().min(0).optional()`、`align: z.enum(['left', 'center', 'right']).optional()`。
2. `pagination` schema 增加 `breakBefore?: boolean`。
3. 结构化诊断（文案走 `core/i18n`）：
   - `FLOW_INVALID_GAP`：`gap < 0` 或非有限数；
   - `FLOW_CONFLICT_CONTAINER_LAYOUT`：`flowLayout` 与 `div` 现有网格/行列字段同时配置；
   - `FLOW_REQUIRES_DATASOURCE_V2`：使用 `flowLayout` 但未声明 `dataSourceVersion: 2`；
   - `FLOW_LAYOUT_NOT_SUPPORTED_ON_CELL`：`cell` 配置 `flowLayout`；
   - `FLOW_AUTO_PAGINATE_INVALID_SCOPE`：`autoPaginate` 配置在非顶层正文 `div`、嵌套容器、`cell`、页眉页脚或表格单元格内；
   - `FLOW_AUTO_PAGINATE_NOT_LAST_BLOCK`：`autoPaginate` 容器之后存在同页非固定正文元素；
   - `FLOW_BREAK_BEFORE_INVALID_SCOPE`：`breakBefore` 配置在单页流式或非流式元素；
   - `FLOW_ITEM_OVERLAP_CONFIG`：负边距、非法尺寸或配置导致流式项边界相交；
   - `PAGE_NUMBER_RULE_FORBIDDEN`：新代际页面级规则或正文流式项引用 `pageIndex` / `totalPages`。
4. 历史模板（未声明 `dataSourceVersion: 2`）不因页面规则中的页码条件被新契约拦截，继续走兼容求值；一旦声明 `dataSourceVersion: 2` 或使用 `flowLayout`，即执行上述禁止诊断。
5. 同步更新 `skills/worm-print/scripts/template/validate_template.py`，并运行 `npm run skills:sync` 同步镜像。

---

## 三、核心引擎设计（`packages/core` 同构实现）

### 3.1 管线编排

新代际模板（`dataSourceVersion: 2` 或包含 `flowLayout`）走以下编排：

1. **数据绑定**：`bindData` 展开循环结构与流式项队列；静态 `options.visible === false` 作为初始隐藏；执行元素/容器 `rules` 与 `dynamic` 的非页码规则求值。
2. **设计页显隐**：对每个设计页执行 `evaluatePageVisibility`。新代际页面规则不含 `pageIndex` / `totalPages`，页面显隐可在测量前确定；隐藏设计页直接跳过渲染、测量、流式排布与错误判定（R1.4、R5.6）。
3. **测量**：对可见流式项按容器可用宽度收缩，使用离屏测量 DOM 取真实高度；表格/`flowList` 取整项高度或表格行切片测量数据。
4. **流式排布**：`resolveFlowContainers` 自底向上计算嵌套容器实高、可见项派生坐标、同页组实时边界与单页溢出诊断数据；容器高度由内容决定，不推动同页绝对定位元素。
5. **单页溢出校验**：`mode === 'singlePage'` 且容器内容超出页面可用高度时记录并抛出 `FLOW_OVERFLOW`；同页组过高与单项过高按后述规则在分页阶段抛出。
6. **跨页分页**：`autoPaginate` 容器按流式项边界与同页组规则分页；普通表格按行跨页并重复表头；同页组内表格整表不可拆；产生 `FLOW_ITEM_TOO_TALL` / `FLOW_GROUP_TOO_TALL` 时阻断。
7. **空白页移除与页码重排**：移除无可见正文的物理页（纯空白模板例外），按最终剩余页重排页码；页眉、页脚、固定/重复元素的页码视觉属性或非流式显隐规则按最终页序求值。
8. **输出**：`generateHtml` / `toPdf`。

历史模板（未声明 `dataSourceVersion: 2` 且未使用 `flowLayout`）保持现有管线：`compactDynamicLayout`、两阶段页面显隐（含 `pageIndex` / `totalPages`）与现有分页逻辑不进入新流式路径。

### 3.2 流式排版算法（新建 `packages/core/src/render/flow-layout.ts`）

纯 TS、无 DOM 依赖，core 渲染管线与 canvas 设计器共用：

1. **可见性**：容器自身被隐藏时整棵子树折叠，容器实体高度为 0，不参与外层占位与错误判定；流式项按静态 `visible` 初始值叠加 `rules` / `dynamic` 结果确定最终可见性，祖先隐藏向下传播。
2. **队列构建**：按直接子元素顺序构建流式项；循环子容器按数据实例拆项；`table` / `flowList` 整项；嵌套流式容器递归完成内部排布后作为一个项。
3. **宽度收缩与测量**：容器内宽 `innerWidth = width - padding.left - padding.right - borderLeftMm - borderRightMm`；当项宽大于 `innerWidth` 时按 `innerWidth` 重测高度；不放大宽度。高度可变项以测量结果为准；表格在组外保留行切片数据，在组内按整表高度测量。
4. **容器高度与外部关系**：容器渲染高度由可见项累计高度、间距与内边距决定；不修改同页绝对定位兄弟元素坐标。单页流式容器与同页非固定元素发生重叠时记录告警，不阻断；`autoPaginate` 容器后的非固定正文元素由契约与设计器诊断阻断。
5. **纵列定位**：游标 `cursorY = padding.top`；对每个可见项计算 `renderWidth = Math.min(item.width, innerWidth)`、`renderLeft`（按 `left/center/right` 对齐）、`renderTop`，累加 `gap` 与项高；负边距或非法尺寸导致边界相交时输出 `FLOW_ITEM_OVERLAP_CONFIG`。
6. **同页组**：可见项过滤完成后，按 `keepWithNext` 链推导连续同页组。组首若为可见项且自身 `breakBefore === true`，则在自动跨页排布中强制另起一页；组首被隐藏时以剩余首个可见项作为新组首，是否换页只取该可见项自身 `breakBefore`；整组隐藏则换页取消。
7. **页码守卫**：新代际正文流式容器及其后代不得使用 `pageIndex` / `totalPages` 改变几何或显隐，契约先拦截，运行时求值器再兜底诊断；页眉、页脚、固定/重复元素沿用现有非流式页码规则能力。

### 3.3 单页溢出与自动跨页续排

1. **单页流式溢出**：
   - 对固定纸页面，页面可用底边为扣除上下边距、页眉页脚与 `safetyMargin` 后的内容区底边；连续纸沿用现有不分页语义，不触发固定页高溢出（显式 `paperHeightMm` 逃生门除外）。
   - `containerTop + containerResolvedHeight > pageBottomLimit + 0.01` 时抛出：
     ```ts
     new PrintFailure('FLOW_OVERFLOW', message, {
       details: { pageIndex, containerId, containerName, requiredMm, availableMm, overflowMm }
     })
     ```
   - 不裁切、不缩放、不降级分页。
2. **流式分页适配器**：
   - 复用 `planPagedBlockSlices`，新增 `FlowContainerPagedAdapter`，以流式项为不可拆行组、以同页组为更大不可拆单元。
   - 普通项按项边界放入当前页或移到下一页；表格在普通队列中委托表格分页器按行跨页并支持重复表头。
   - 单项高度超过整页可用高度时抛出 `FLOW_ITEM_TOO_TALL`，`details` 包含 `pageIndex/containerId/itemId/heightMm/availableMm`。
   - 同页组整体放不下当前页剩余空间时整组移到下一页；整组高度超过整页可用高度时抛出 `FLOW_GROUP_TOO_TALL`，`details` 包含 `pageIndex/containerId/groupHeadId/groupHeightMm/availableMm`。
   - 组内表格按整表作为一个不可拆块，不做行切片、不重复表头；整组过高同样按 `FLOW_GROUP_TOO_TALL` 处理。
   - `breakBefore` 作用于组首，遇到时先结束当前页；若组后无可见项，产生的空页由 R7 移除。
3. **回填**：隐藏项在队列构建阶段已过滤，同页组也在过滤后重建，后续可见项与组自然前移回填。

### 3.4 多页模板与整页显隐

- `prepareMultiCopy` 中每个设计页独立绑定、测量、分页；页面规则先按业务数据评估，隐藏设计页直接跳过，不进入测量/流式/错误判定。
- 一个设计页内的 `autoPaginate` 容器可生成 1..N 张物理页，均归属该设计页：使用该设计页纸型、页眉、页脚和容器宽度；结束后接下一个可见设计页，不把内容写入其他设计页，也不做跨设计页流式链。
- 设计页显隐作用于该设计页全部续页；生成后的续页不作为独立显隐单位。
- 多页模板最终按可见设计页及其续页顺序重排输出页码和总页数。

### 3.5 空白页移除与兼容性

- 在 `packages/core/src/print/page-visibility.ts` 增加 `hasVisibleBodyContent(layout: PageLayout, bound: TemplateData)`：只检查正文区可见元素/切片，排除页眉、页脚、页码元素、背景与水印。
- 由静态/规则显隐、流式内容减少、同页组移动、跨页续排或组前换页导致某物理页无可见正文时移除该页；全部移除抛 `NO_PRINTABLE_PAGE`。
- **例外**：模板正文 `elements` 本身为空的纯空白模板保留 1 页供空白预览，不触发 `NO_PRINTABLE_PAGE`。同步修改 `page-visibility-pipeline.spec.ts` 中 IL6DW0 的“仅元素全隐保留空白页”断言为新的 R7 语义。
- 新代际绝对定位元素隐藏后原位留空；历史模板继续执行 `compactDynamicLayout`，不从旧模板删除该逻辑。
- 静态 `options.visible === false` 在绑定阶段统一作为初始隐藏，后续 `rules` / `dynamic` 可以 `visible: true` 覆盖；渲染、流式队列与空白页判定共用该结果。

---

## 四、三端错误码与批量打印传播（R5、R6、R9）

沿用 `NO_PRINTABLE_PAGE` 传播链，`PrintFailureCode` 新增 3 个错误码：

| 错误码 | 触发场景 | `core` i18n 键 | `services/render` HTTP | `clients/client` 协议与历史 | `packages/mcp` 提示 |
| --- | --- | --- | --- | --- | --- |
| `FLOW_OVERFLOW` | 单页流式容器内容超出页可用高度 | `service.flowOverflow` | `422` | `ServerErrorCode` 新增，写失败历史 | 提示缩短内容或改用自动跨页模式 |
| `FLOW_ITEM_TOO_TALL` | 自动跨页模式下单个不可拆分流式项高于整页可用高度 | `service.flowItemTooTall` | `422` | `ServerErrorCode` 新增，写失败历史 | 提示缩小该元素高度或拆分内容 |
| `FLOW_GROUP_TOO_TALL` | 同页组总高超过整页可用高度（含组内表格整表过高） | `service.flowGroupTooTall` | `422` | `ServerErrorCode` 新增，写失败历史 | 提示拆分组内元素或取消同页组 |

- `PrintFailure` 增加可选 `details`：`copyIndex`、`pageIndex`、`containerId`、`elementId`、`groupHeadId`、`requiredMm`、`availableMm`、`overflowMm` 等定位字段。
- **批量打印**：任一份触发上述三个错误码时，经 `wrapCopyFailure` 保留原错误码与定位字段并向上阻断整批，不生成缺页、截断或部分合并文档；桌面客户端整次作业记录失败状态与错误码。
- 涉及文件：`packages/core/src/print/errors.ts`、`packages/core/src/client/protocol.ts`、三语 i18n、`services/render/src/http-errors.ts`、`clients/client/src/main/template-renderer.ts` 与 `print-engine.ts`、`packages/mcp/src/render-tools.ts` 与 `image-tools.ts`。

---

## 五、设计器交互与校验（R1.10、R8、R10）

在 `packages/canvas` 中，文案全部走 `core/i18n`：

1. **容器属性面板**：
   - `div` 增加「流式布局」分组：开关 `flowLayout.enabled`、模式（单页流式 / 自动跨页续排）、统一间距（mm，最小值 0，默认 0）、水平对齐（左/中/右，默认左对齐）。
   - 开启流式后隐藏并禁用现有网格/行列字段，避免两套布局字段同时编辑；关闭后恢复显示原网格配置。
   - `cell` 继续在现有 `childLayout: 'flow'` 能力中配置单页流式，不出现 `flowLayout` 开关。
2. **画布实时重排**：
   - 按当前示例数据执行静态/规则显隐过滤与 `computeFlowLayout`；高度可变项读取画布当前 DOM 实测高度，经 `unit-system` 换算为 mm 后回喂排布函数，实时更新位置、间距与告警。
   - 拖拽调序使用插入指示线，重排 `children` 列表；缩放手柄仅开放宽度调整；纵坐标由流式算法接管。
   - 关闭流式后 `div` 回到网格布局、`cell` 回到绝对定位；此前 `left/top` 不被破坏。
3. **同页组交互**：
   - 多选连续流式项后提供「组成同页组」/「取消同页组」，为除末项外成员写入 `keepWithNext: true`，并同步列表标识。
   - 组首提供「组前另起一页」开关（`breakBefore`），仅自动跨页模式可用；组支持整组拖拽移动。
   - 同页组内放入表格时提示“组内表格不按行跨页、不重复表头”。
4. **整页与静态显隐预览**：
   - 页面页签和画布横幅按示例数据实时显示整页隐藏状态与原因；隐藏页保留用于编辑。
   - 图层小眼睛写入的 `options.visible` 参与画布流式折叠与告警，不再出现“设计器隐藏但出纸仍显示”的不一致。
5. **告警与保存阻断**：
   - 单页溢出、单项超高、同页组过高、非法间距/重叠配置、`autoPaginate` 非最后一个非固定正文块：设计器实时高亮定位。
   - 流式非法配置、重叠不变量破坏、同页组非法配置、`breakBefore` 非法作用域：`validateTemplate()` 阻断保存并给出修复指引。
   - 非流式绝对定位元素之间、以及单页流式容器与同页非固定元素之间的有意叠加（印章、水印等）：仅警告，不阻断保存或输出。
   - 原有布局区域因规则隐藏出现大块连续留白时提示可改用流式容器，不自动迁移。

---

## 六、独立示例 Demo 与四宿主接入（R11）

### 6.1 体检报告示例

- 新建 `demos/templates/template-health-report-flow.json`，不改写存量 `template-health-report.json`；模板声明 `dataSourceVersion: 2`，表达式使用全路径。
- 场景数据通过共享 `SAMPLES` 的可选 `dataPresets` 提供，至少覆盖：
  1. **常规完整报告**：多设计页均可见，流式区块按间距排列，含绝对定位印章叠加告警。
  2. **整页隐藏与前移重排**：隐藏「专项检查」设计页，验证整页及其续页消失、页码与总页数重排。
  3. **多元素隐藏与流式补位**：隐藏多个流式项、循环实例与嵌套流式区块，验证列表顺序补位、无空白无重叠；包含静态 `visible: false` 项折叠验证。
  4. **单页流式溢出**：单页流式容器注入超长条目，验证画布告警与运行时 `FLOW_OVERFLOW` 阻断。
  5. **自动跨页续排与空白页移除**：长列表/多条建议跨页，表格按行跨页重复表头，末尾空页移除、页码准确。
  6. **同页组与组前换页**：同页组在剩余空间不足时整组后移；组首 `breakBefore` 强制另起一页；另提供同页组过高场景验证 `FLOW_GROUP_TOO_TALL` 告警与阻断。

### 6.2 四宿主接入

- 在 `demos/apps/vue3`、`demos/apps/vue2`、`demos/apps/react`、`demos/apps/jquery` 共用同一份模板与 `dataPresets`。
- 在共享示例元数据中增加可选 `dataPresets`，四宿主只在选中带预设的示例时渲染统一的场景数据下拉，切换后更新设计器示例数据、预览与打印数据。
- 模板与场景数据保持单一真源，由现有 `npm run samples:demos` 同步到四宿主。

---

## 七、分阶段实施计划与验收矩阵

| 阶段 | 范围与核心交付 | 涉及包 | 阶段验收门禁 |
| --- | --- | --- | --- |
| **M1：数据模型、契约与错误码** | `flowLayout` 类型与 schema、`pagination.breakBefore`、`flowLayout` 仅限 `div` 与 `dataSourceVersion: 2` 约束、互斥与作用域诊断、页码规则禁用诊断、三个流式错误码与三语 i18n、`validate_template.py` 同步 | `core`、`contract`、`skills` | `npm test -w @worm-print-platform/contract`、i18n 校验全绿 |
| **M2：Core 流式引擎与兼容隔离** | `flow-layout.ts`、宽度收缩重测、循环实例拆项、同页组与 `breakBefore`、单页溢出、`FlowContainerPagedAdapter`、表格按行跨页与组内整表、单项/组过高阻断、新代际页面显隐先求值、多页设计页隔离、静态 `visible` 统一、R7 空白页移除与纯空白模板例外、历史 `compactDynamicLayout` 与页面级页码规则兼容路径 | `core` | `core` 单测、`test:pagination`、`test:table-compat` 全绿 |
| **M3：三端错误映射与批量阻断** | `render` HTTP 422 映射、`client` 协议/历史/桥接映射、`mcp` 文案、三个错误码与详情透传、批量打印原子阻断与三端一致性测试 | `render`、`client`、`mcp` | 三包单测与 Chromium 分页集成测试全绿 |
| **M4：Canvas 设计器流式编辑与告警** | `div` 流式属性面板、`cell` 现有 flow 配置、画布 DOM 实测重排、同页组创建/取消/整组移动、组前换页、关闭恢复原布局、隐藏页与静态隐藏预览、保存阻断、真实浏览器 Web Component 交互用例 | `canvas` | 类型检查、单测、真实浏览器交互用例、`test:table-compat -- --suite=all` 全绿 |
| **M5：体检报告 Demo、四宿主接入与全量验收** | 独立模板与 6 组场景、共享 `dataPresets`、四宿主场景下拉、Playwright 四宿主 E2E、三端一致性验收与存量回归报告 | `demos/apps/*`、`testing` | 四宿主构建与 E2E 全绿，全仓 `build`、`test`、`test:pagination`、`test:table-compat -- --suite=all` 全绿 |

---

## 八、评审结论

原第八节列出的待确认项已全部关闭：

- 空白页按 R7 全仓统一移除，纯空白模板保留 1 页，不增加 `preserveBlankPages` 开关。
- 分页控制改为同页组配置，不新增 `pageBreak` 元素；组过高新增 `FLOW_GROUP_TOO_TALL`。
- 流式容器使用 `div.options.flowLayout`，`cell` 复用 `childLayout: 'flow'`；`div` 关闭流式回到网格布局。
- 新代际 `flowLayout` 必须声明 `dataSourceVersion: 2`，历史模板保留旧动态收缩与页面级页码规则兼容。
- 页面级规则与正文流式项禁用 `pageIndex` / `totalPages`；页眉、页脚、固定/重复元素保留现有页码规则能力。
