# 规则引擎驱动的页面显隐与流式排版 — 技术设计方案与分阶段实施计划

- 日期：2026-12-29
- 基线提交：`master` @ `985e3f7`
- 对应需求：`docs/superpowers/specs/2026-12-29-rule-engine-flow-layout-requirements.md`（R1–R11，D1–D14）
- 状态：技术方案待评审（确认后按 M1–M5 分阶段实施）

---

## 一、现状盘点与核心设计原则

基于 `master @ 985e3f7` 源码，本仓已具备以下底座能力：

1. **页面级可见性（R1 已落地约 80%）**：`packages/core/src/print/page-visibility.ts` 已实现两阶段页面可见性求值、`NO_PRINTABLE_PAGE` 三端错误映射（`core/print/errors.ts` → `services/render/src/http-errors.ts` HTTP 422 → `clients/client/src/main/template-renderer.ts` & `print-engine.ts` → `packages/mcp`）以及设计器「规则页签 → 页面规则 / 关键元素」UI。
2. **共享可切页块内核**：`packages/core/src/render/paged-block.ts`（`planPagedBlockSlices`）已抽取表格与动态容器的公共预算/行组切片逻辑；`packages/core/src/render/html-container.ts` 已支持 `div`（`paginationMode: 'fixed' | 'dynamic'`）与 `cell`（`childLayout: 'absolute' | 'flow'`）。
3. **规则引擎**：`packages/core/src/render/dynamic-rules.ts` 已支持 `rules` 条件树、`stopOnMatch`、全路径表达式（`packages/core/src/render/path.ts`）、两阶段（布局前 / 页码感知后）求值与 `_dynamicDiagnostics`。

### 核心架构原则（严格遵守 `AGENTS.md` 铁律）

- **单向分层**：所有流式排版、溢出/超高检测、跨页切片与空白页判定全部在 `packages/core` 纯 TS 同构实现；`canvas` 仅消费 `core` 布局结果与交互状态；`render` 与 `client` 仅做错误码映射。
- **单位铁律**：模型与布局输出全程使用 `mm`（坐标、宽高、间距、内边距）与 `pt`（字号、线宽），零 `px`；设计器 DOM 测量经 `packages/core/src/unit-system.ts` 换算为 `mm`。
- **存量零破坏**：未开启流式布局的模板走原绝对定位管线；不修改存量 `div` 的 `paginationMode`、`cell` 的 `childLayout` 与 `flowList` 既有语义；不批量改写存量模板。
- **单一规则语法**：不新增第二套显隐规则，全部复用 `options.rules`（元素）与 `page.rules`（页面）。

---

## 二、数据模型与契约设计（R2、R3、R9）

### 2.1 流式布局配置结构（容器级 `options.flowLayout`）

为避免与既有 `flowList.options.flowLayoutMode`、`div.options.paginationMode`、`cell.options.childLayout` 产生语义混淆，在容器元素（`div`、`cell`）的 `options` 上新增可选结构化字段 **`flowLayout`**：

```ts
export type ContainerFlowMode = 'singlePage' | 'autoPaginate'
export type ContainerFlowAlign = 'left' | 'center' | 'right'

export interface ContainerFlowLayout {
  /** 是否开启流式布局；缺省或 false 保持绝对定位 */
  enabled: boolean
  /** 流式模式：单页流式（默认）| 自动跨页续排 */
  mode?: ContainerFlowMode
  /** 相邻可见流式项之间的统一纵向间距（mm，>= 0，默认 0） */
  gap?: number
  /** 流式项在容器可用宽度内的水平对齐（默认 'left'） */
  align?: ContainerFlowAlign
}
```

**字段语义与互斥约束**：

| 字段 / 场景 | 语义与校验规则 |
| --- | --- |
| `flowLayout.enabled !== true` | 保持绝对定位，存量行为 100% 不变 |
| `flowLayout.enabled === true` | 启用纵列流式排版：`mode` 默认 `'singlePage'`，`gap` 默认 `0`（必须有限数且 `>= 0`），`align` 默认 `'left'` |
| `div` 开启 `flowLayout` | 放开直接子元素类型约束，允许任意流式项（`text`、`longText`、`image`、`rect`、`oval`、`hline`、`vline`、`checkboxLabel`、`barcode`、`qrcode`、`html`、`table`、`flowList`、`div`、`cell`、`pageBreak`）；与旧 `paginationMode: 'dynamic'` 互斥（契约报错，避免双引擎冲突） |
| `cell` 开启 `flowLayout` | 仅允许单页模式（`mode: 'singlePage'`，因 `cell` 不可跨页拆分；若设为 `autoPaginate` 契约层直接拒绝并提示改用顶层 `div`） |
| 显式分页符（R6.4） | 新增或复用显式分页标记（推荐：流式项级布尔属性 `options.pageBreakBefore?: boolean` + 独立轻量流式项 `type: 'pageBreak'` 均支持，或统一收敛为单一形式，详见第八节确认项） |

### 2.2 坐标快照与关闭恢复机制（R8.3）

为满足「开启流式后不破坏开启前的绝对定位坐标，关闭流式后原样恢复」且不污染运行时渲染：

- **模板模型内不引入冗余脏坐标**：开启流式时，**不覆盖**子元素原有的 `options.left` 与 `options.top`！
- 运行时与设计器画布在渲染流式容器时，均通过纯函数 `computeFlowLayout(container, ctx)` 动态计算每个可见子元素的**派生渲染坐标**（`renderLeft`、`renderTop`、`renderWidth`、`renderHeight`）。
- 用户在流式模式下：
  - **拖拽调序**：仅重排 `container.options.children` 数组顺序（R3.1），不改子元素 `top`；
  - **拖拽调宽**：仅更新子元素 `options.width`（受容器可用宽度上限约束）；
  - **关闭流式（`flowLayout.enabled = false`）**：子元素原有的 `options.left` / `options.top` 从未被覆盖，关闭瞬间即可无损恢复原绝对定位坐标，且天然支持 `store.undo()` / `redo()`。

### 2.3 契约校验（`packages/contract`）

在 `packages/contract/src/schema/element.ts`、`option-meta.ts`、`validate.ts` 中新增：

1. `flowLayoutSchema`：`enabled: z.boolean()`、`mode: z.enum(['singlePage', 'autoPaginate']).optional()`、`gap: z.number().finite().min(0).optional()`、`align: z.enum(['left', 'center', 'right']).optional()`。
2. 合法性诊断（新增结构化诊断码，中英文走 `core/i18n`）：
   - `FLOW_INVALID_GAP`：`gap < 0` 或非有限数；
   - `FLOW_CONFLICT_MODE`：`div` 同时启用 `flowLayout.enabled: true` 与 `paginationMode: 'dynamic'`；
   - `FLOW_AUTO_PAGINATE_INVALID_SCOPE`：在页眉/页脚、非顶层嵌套容器或 `cell` 中配置 `mode: 'autoPaginate'`；
   - `FLOW_ITEM_OVERLAP_CONFIG`：负边距或非法高度配置导致相邻流式项物理边界相交（R3.5 / R8.6）。
3. 同步更新 `skills/worm-print/scripts/template/validate_template.py`（并运行 `npm run skills:sync` 同步镜像）。

---

## 三、核心引擎设计（`packages/core` 同构实现）

### 3.1 完整管线编排（不破坏既有 7 阶段主干）

在 `packages/core/src/print/pipeline.ts` 与 `packages/core/src/render/` 中，将流式排版无缝融入既有管线：

```mermaid
flowchart TD
    A["1. 数据绑定 bindData<br/>含元素/容器规则求值（阶段一：非页码）"] --> B["2. 页面级规则阶段一求值<br/>evaluatePageVisibility（非页码）<br/>隐藏页直接跳过测量/流式/分页（R1.4）"]
    B --> C["3. 宽度收缩与 DOM 高度测量<br/>measure：流式项宽 > 容器可用宽时先按收缩宽测量（R3.3/R3.6）"]
    C --> D["4. 流式排版与嵌套高度回传<br/>resolveFlowContainers（自底向上计算容器实高与可见项坐标）"]
    D --> E{"5. 单页流式溢出校验（R5）<br/>mode=singlePage 且总高 > 页可用高？"}
    E -- "是" --> F["阻断：抛 PrintFailure('FLOW_OVERFLOW')<br/>附 pageIndex / containerId / overflowMm"]
    E -- "否" --> G["6. 分页与跨页续排 paginate（R6）<br/>autoPaginate 走项边界分页 + 表格按行跨页<br/>单项 > 页可用高抛 FLOW_ITEM_TOO_TALL"]
    G --> H["7. 页面规则阶段二（页码）+ 空白页移除（R1.5/R7）<br/>过滤隐藏页与无可见正文页 → 重排 pageIndex/totalPages"]
    H --> I{"剩余可见页数 == 0？"}
    I -- "是" --> J["抛 PrintFailure('NO_PRINTABLE_PAGE')"]
    I -- "否" --> K["8. 最终页码感知属性求值 + generateHtml / toPdf"]
```

### 3.2 流式排版算法（新建 `packages/core/src/render/flow-layout.ts`）

纯 TS、无 DOM 依赖，同时供 `core` 渲染管线与 `canvas` 设计器实时预览共用：

1. **祖先可见性传播（R2.7、R4.5）**：
   - 若流式容器自身 `visible === false`，整棵子树标记隐藏，容器渲染高度为 `0`，不参与外层占位与溢出校验。
2. **流式项展开与顺序（R2.3、R2.4、R3.1）**：
   - 严格按 `container.options.children` 索引顺序遍历，**绝不按 `top`/`left` 排序**；
   - 循环容器（带 `dataSource` 的 `div` 或 `flowList`）在 `bindData` 后展开的每个实例作为独立流式项依次进入队列；
   - 表格（`table`）整表作为单个流式项；表格内部行/格隐藏不单独触发外层流式重排，仅通过表格自身实测高度影响外层（R2.5）；
   - 嵌套流式容器先递归完成内部流式排版，产出汇总高度后回传给外层作为单个流式项高度（R2.6）。
3. **宽度收缩与重测（R3.3、R3.6）**：
   - 容器可用宽度 `innerWidth = container.width - pad.left - pad.right - borderLeftMm - borderRightMm`；
   - 在测量阶段（`measure.ts`）构造离屏测量 DOM 时，若流式项 `item.width > innerWidth`，测量容器宽度钳制为 `innerWidth`，确保文本折行后实测高度与最终渲染一致；若 `item.width <= innerWidth`，保持原宽不放大。
4. **纵列定位、对齐与不重叠保证（R3.2、R3.4、R3.5）**：
   - 仅遍历 `visible !== false` 的流式项；
   - 游标 `cursorY = pad.top`；对第 `i` 个可见项：
     - `renderWidth = Math.min(item.width, innerWidth)`
     - `renderLeft`：
       - `'left'`：`pad.left`
       - `'center'`：`pad.left + (innerWidth - renderWidth) / 2`
       - `'right'`：`pad.left + (innerWidth - renderWidth)`
     - `renderTop = cursorY`（若 `i > 0`，先累加 `gap`）
     - `cursorY = renderTop + item.measuredHeight`
   - 校验不重叠断言：`item[i].renderTop >= item[i-1].renderTop + item[i-1].measuredHeight - 1e-6`（若负外边距等配置破坏该不变量，记录配置非法错误）。
5. **页码条件守卫（R4.4）**：
   - 复用 `dynamic-rules.ts` 既有 `ruleReferencesPageNumbers` 守卫：流式容器及其后代元素引用 `pageIndex` / `totalPages` 时，阶段二仅允许修改纯视觉属性，禁止改动 `visible` / `width` / `height` / `fontSize` / `content` 等几何属性，防止分页振荡。

### 3.3 单页溢出与自动跨页续排（R5、R6）

1. **单页流式溢出判定（R5.1、R5.3、R5.4）**：
   - 条件：`flowLayout.enabled === true && mode === 'singlePage'`；
   - 页面可用底边 `pageBottomLimit = pageContentHeight`（固定纸扣除上下边距、页眉/页脚高度与 `safetyMargin`；连续纸不触发单页高度溢出，除非显式指定 `paperHeightMm` 逃生门）；
   - 当 `containerTop + containerResolvedHeight > pageBottomLimit + 0.01`（0.01mm 浮点容差）时，**不裁切、不缩放、不降级分页**，直接抛出：
     ```ts
     new PrintFailure('FLOW_OVERFLOW', tr('service.flowOverflow', { page: pageIndex, container: containerId, overflowMm }), {
       details: { pageIndex, containerId, containerName, requiredMm, availableMm, overflowMm }
     })
     ```
2. **自动跨页续排（R6.1–R6.6）**：
   - 复用 `packages/core/src/render/paged-block.ts` 的 `planPagedBlockSlices` 抽象，新增 `FlowContainerPagedAdapter`：
     - **普通不可拆分流式项**（文本、图片、形状、复选框、普通容器、循环实例）：按项边界整体放入当前页或整体推至下一页；
     - **单项超高阻断（R6.3）**：若单个不可拆分流式项的 `measuredHeight + chromeHeight > fullPageHeight + 0.01`，直接抛出：
       ```ts
       new PrintFailure('FLOW_ITEM_TOO_TALL', tr('service.flowItemTooTall', { page: pageIndex, container: containerId, item: itemId, heightMm, availableMm }), { ... })
       ```
     - **表格流式项（R6.2）**：委托既有表格分页器按行跨页并支持 `repeatHeader`；
     - **显式分页符（R6.4）**：遇到分页符时强制结束当前页，新起一页继续排后续流式项（若分页符后无可见项，末尾空页由 R7 移除）；
     - **回填与前移（R6.5）**：流式排版发生在规则显隐过滤之后，隐藏项已被移出流式队列，后续可见项天然前移回填。

### 3.4 整页显隐联动与空白页自动移除（R1.8、R7、R10.2）

1. **多页模板 + 流式续排联动（R1.8）**：
   - 在 `prepareMultiCopy`（`packages/core/src/print/pipeline.ts`）中：
     - 第一阶段先按业务数据评估每个设计页的 `evaluatePageVisibility`，被规则隐藏的设计页直接标记为跳过，不参与渲染/测量/流式排版，也不作为续页目标；
     - 每个可见设计页内的 `autoPaginate` 流式容器自然产出 1..N 个物理页（归属该设计页的 `layoutsPerPage[i]`），随后接续下一个可见设计页；因此隐藏设计页绝不会接收前页的续排内容，也不会留空白页。
2. **无可见正文空白页自动移除（R7.1–R7.6、R10.2）**：
   - 在 `packages/core/src/print/page-visibility.ts` 新增纯函数 `hasVisibleBodyContent(layout: PageLayout, bound: TemplateData): boolean`：
     - 仅检查 `layout.sections`（正文区切片），**排除**页眉、页脚、页码元素（`type === 'pageNumber'`）、页面背景与水印（R7.2）；
     - 若某物理页 `sections` 为空，或所有正文元素/切片均不可见（如表格数据行全部被规则隐藏且无可见表头/表脚、流式容器内所有项隐藏、显式分页符后无正文项），判定为「无可见正文空白页」并自动移除；
   - **存量兼容边界说明（重要）**：
     - 现有 `page-visibility-pipeline.spec.ts` 中有 1 条用例约定「无页面规则、仅元素全隐时保留空白页」。按本需求 R7.1–R7.3 与 R10.2，空白页移除升级为默认行为（全部页面移除时统一抛 `NO_PRINTABLE_PAGE`），需同步更新该存量单测并在 `CHANGELOG` / 迁移说明中明确记录；若需兼容旧模板保留空白页，可讨论是否提供模板级逃生开关（见第八节确认项）。
   - **页码与总页数重排（R7.5）**：
     - 在移除「页面规则隐藏页」与「无可见正文空白页」之后，统一按最终剩余物理页重排 `pageIndex = 1..N`、`totalPages = N`，再执行页眉/页脚/固定/重复元素的阶段二页码感知规则与 HTML 生成。

---

## 四、三端错误码与批量打印传播（R5、R6、R9）

完全沿用 `NO_PRINTABLE_PAGE` 的既有传播链，在 `PrintFailureCode` 新增 2 个错误码：

| 错误码 | 触发场景 | `core` i18n 键 | `services/render` HTTP 状态 | `clients/client` 协议码与历史 | `packages/mcp` 提示 |
| --- | --- | --- | --- | --- | --- |
| `FLOW_OVERFLOW` | 单页流式容器内容超出页可用高度 | `service.flowOverflow` | `422` `{ code, message }` | `ServerErrorCode` 新增，写失败历史 `errorCode: 'FLOW_OVERFLOW'` | 提示调整内容或改用自动跨页模式 |
| `FLOW_ITEM_TOO_TALL` | 自动跨页模式下单个不可拆分流式项高于整页可用高度 | `service.flowItemTooTall` | `422` `{ code, message }` | `ServerErrorCode` 新增，写失败历史 `errorCode: 'FLOW_ITEM_TOO_TALL'` | 提示缩小该元素高度或拆分内容 |

**批量打印（R5.5）行为**：
- 与 `NO_PRINTABLE_PAGE`（批量跳过零页份）**不同**，R5.5 明确要求：批量打印中单份数据触发 `FLOW_OVERFLOW` 或 `FLOW_ITEM_TOO_TALL` 时，**不得静默跳过或输出残缺文档**，必须通过 `wrapCopyFailure(err, index)` 保留原 `PrintFailureCode` 并附带份序（`第 N 份渲染失败：...`）向上抛错阻断；桌面客户端任务历史同步记录失败状态与错误码。

**涉及文件清单**：
- `packages/core/src/print/errors.ts`（扩展 `PrintFailureCode` 与可选 `details` 元数据）
- `packages/core/src/client/protocol.ts`（扩展 `ServerErrorCode`）
- `packages/core/src/i18n/locales/{zh-CN,en-US,th-TH}.ts` + `npm run i18n:keys`
- `services/render/src/http-errors.ts`（`NO_PRINTABLE_PAGE`、`FLOW_OVERFLOW`、`FLOW_ITEM_TOO_TALL` 统一映射为 HTTP 422）
- `clients/client/src/main/template-renderer.ts` & `print-engine.ts`
- `packages/mcp/src/render-tools.ts` & `image-tools.ts`

---

## 五、设计器交互与校验体验设计（R1.10、R8、R10.3）

在 `packages/canvas` 中，所有文案均走 `core/i18n`，不硬编码中英文：

1. **容器属性面板（流式布局分组）**：
   - `div` / `cell` 属性面板新增「流式布局」开关（`flowLayout.enabled`）；
   - 开启后展开：模式选择（单页流式 / 自动跨页续排，`cell` 禁用跨页选项并给提示）、统一间距（mm，步进 0.5mm，最小值 0）、水平对齐（左/中/右三段按钮）；
   - 切换开关时保留子元素原 `left`/`top`，关闭即刻恢复绝对定位（R8.3）。
2. **画布实时流式重排与编辑约束（R8.1、R8.2）**：
   - 画布渲染容器时，若 `flowLayout.enabled === true`，按当前示例数据执行 `bindData` + `computeFlowLayout`（复用 `core` 同构函数）渲染可见项与间距，隐藏项在画布上折叠（并在图层面板显示「已由规则隐藏」徽标）；
   - **拖拽行为**：在流式容器内拖拽子元素时，禁用自由 Y 轴坐标修改，改为**插入指示线调序**（重排 `children` 数组并同步图层树）；缩放手柄仅开放宽度调整（钳制 `<= innerWidth`），纵坐标自动由流式引擎接管。
3. **整页显隐画布状态与预览（R1.10、R8.7）**：
   - 多页标签栏（Page Tabs）及属性台「页面规则」区实时按当前示例数据评估各页可见性；
   - 被隐藏的页面保留在模板中可供继续编辑，但在页签与画布顶部横幅显示明确「当前示例数据下已隐藏（命中规则：xxx）」标识；切换示例数据或启停规则时即时刷新。
4. **实时告警与保存阻断（R5.2、R8.4–R8.6、R10.3）**：
   - **单页溢出警告**：在溢出容器边框叠加红色虚线警示框 + 溢出超界高亮遮罩，并在顶部/状态栏列出定位信息（页码 + 容器名 + 超出毫米数）；
   - **跨页单项过高警告**：高亮标出超整页高度的流式项；
   - **流式非法配置/重叠阻断（R8.6）**：保存前校验流式配置与不重叠不变量，若非法则阻断保存并定位修复指引；
   - **非流式重叠警告（R8.5）**：检测绝对定位元素间重叠时仅显示温和提示（不阻断保存/打印）；
   - **大块留白提示（R10.3）**：绝对定位区域因规则隐藏出现大块连续空白（如隐藏元素总高 >= 20mm 且下方存在未前移元素）时，在提示条建议改用流式容器，不自动迁移。

---

## 六、独立示例 Demo 与四宿主接入（R11）

### 6.1 体检报告示例模板设计

新建独立模板与配套测试数据集（遵循 `dataSourceVersion: 2` 与表达式全路径铁律）：
- 模板：`demos/templates/template-health-report-flow.json`（不改写存量 `template-health-report.json`，保证回归基线零变更）；
- 数据集：`demos/shared/health-report-flow-scenarios.ts`（或 JSON），提供 5 组一键切换场景数据，精准覆盖 R11.1 全部场景：
  1. **常规完整报告**：多页（封面/基础体检/专项检查/总结建议）均可见，流式区块按统一间距整齐排列，含绝对定位印章叠加（触发非流式叠加警告但不阻断）；
  2. **整页隐藏与前移重排**：隐藏「专项检查」整页（命中页面级 `rules`），验证隐藏页消失、后续「总结建议」页前移且页码/总页数自动变为 `1/3, 2/3, 3/3`；
  3. **多元素隐藏与流式补位**：隐藏多个子项与嵌套流式区块，验证可见项按列表顺序紧密补位、无空白无重叠；
  4. **单页流式溢出**：单页流式容器注入超长条目，验证设计器实时溢出警告与运行时 `FLOW_OVERFLOW` 阻断；
  5. **自动跨页续排 + 空白页移除**：自动跨页流式容器注入长列表/多条异常建议与分页符，验证按项边界续排、表格按行跨页重复表头、末尾空白页自动移除且页码重排准确。

### 6.2 四宿主演示环境接入（R11.2）

在以下四个独立演示工程中新增统一的「规则流式排版（体检报告）」入口（共用同一份模板与场景数据集）：
- `demos/apps/vue3`
- `demos/apps/vue2`
- `demos/apps/react`
- `demos/apps/jquery`

---

## 七、分阶段实施计划与验收矩阵

为控制风险、保持每阶段均可独立构建与全绿回归，拆分为 **5 个里程碑（M1–M5）**：

| 阶段 | 范围与核心交付 | 涉及包 | 阶段验收门禁 |
| --- | --- | --- | --- |
| **M1：数据模型、契约与错误码骨架** | `ContainerFlowLayout` 类型、契约校验（含互斥与非法配置诊断）、`FLOW_OVERFLOW` / `FLOW_ITEM_TOO_TALL` 错误码与三语 i18n、`validate_template.py` 同步 | `core`、`contract`、`skills` | `npm test -w @worm-print-platform/contract` + `i18n:check` 全绿 |
| **M2：Core 流式引擎、跨页续排与空白页移除** | `flow-layout.ts`、宽度收缩重测、`FlowContainerPagedAdapter`（单页溢出阻断 + 跨页项边界/表格跨页/单项超高阻断/分页符）、R1.8 隐藏页联动、R7 无可见正文空白页自动移除与页码重排 | `core` | `npm test -w @worm-print-platform/core`、`npm run test:pagination -w @worm-print-platform/core`、`npm run test:table-compat` 全绿 |
| **M3：三端错误映射与同构集成** | `services/render` HTTP 422 映射、`clients/client` 协议/历史/桥接映射、`packages/mcp` 错误文案、批量打印失败阻断与三端一致性测试 | `render`、`client`、`mcp` | `render` / `client` / `mcp` 全量单测与 Chromium 分页集成测试全绿 |
| **M4：Canvas 设计器流式编辑与告警** | 属性面板流式配置、画布实时流式重排、拖拽调序/调宽、关闭恢复原坐标、隐藏页画布标识与原因预览、溢出/超高/非法重叠阻断保存、非流式重叠与留白提示 | `canvas` | `npm run typecheck -w @worm-print-platform/canvas`、`npm test -w @worm-print-platform/canvas`、`test:table-compat -- --suite=all`（含 D1–D4）全绿 |
| **M5：独立体检报告 Demo、四宿主接入与 E2E 验收** | `template-health-report-flow.json` + 5 场景数据、Vue3/Vue2/React/jQuery 四宿主接入、真实浏览器 Playwright E2E（覆盖整页隐藏、补位间距、无重叠、溢出阻断、跨页续排、空白页移除与页码重排）+ 三端一致性验收报告 | `demos/apps/*`、`testing` | 四宿主构建与 E2E 全绿 + 全仓 `npm run build` / `npm test` / `test:pagination` / `test:table-compat -- --suite=all` 全绿 |

---

## 八、实施前待确认的 3 个关键设计决策

在进入 M1 编码前，建议确认以下 3 处边界口径（其余均已由需求 D1–D14 明确）：

1. **R7 空白页自动移除与存量「元素全隐」模板的兼容策略**：
   - 默认按 R7.1–R7.3 / R10.2 对所有无可见正文的物理页自动移除，并更新 `page-visibility-pipeline.spec.ts` 中既有「仅元素全隐保留空白页」单测；
   - 或在模板顶层保留可选开关（如 `preserveBlankPages?: boolean`，默认 `false`）供极少数需要刻意出空白页的存量场景逃生。
2. **R6.4 显式分页符的建模形式**：
   - 方案 A：流式项级属性 `options.pageBreakBefore?: boolean`（无需新增元素类型，契约/插件/设计器改动最小）；
   - 方案 B：新增内置轻量元素 `type: 'pageBreak'`（在画布和图层树中可视化为一条水平分页虚线，拖放调序更直观）。
3. **R2.6 嵌套流式容器深度上限**：
   - 建议沿用现有 `div` 容器链最多 **2 层**的深度上限（顶层流式容器可包含子流式容器，禁止 3 层及以上无限套娃），既覆盖体检报告「大类 → 子项分组 → 具体条目」场景，又避免测量与分页复杂度失控。
