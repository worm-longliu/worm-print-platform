# 规则引擎驱动的页面显隐与流式排版 — 技术设计方案与后续实施参考

- 日期：2026-12-29
- 基线提交：`master` @ `985e3f7`
- 对应需求：`docs/superpowers/2026-12-29-rule-engine-flow-layout/2026-12-29-rule-engine-flow-layout-requirements.md`（R1–R12，D1–D40）
- 状态：按目标基线与文档评审修订；本轮只定稿需求和设计，不进入编码实施

---

## 一、现状盘点与设计原则

基于 `master @ 985e3f7` 源码，现状如下：

1. **页面级可见性**：`packages/core/src/print/page-visibility.ts` 已实现两阶段页面显隐求值、`NO_PRINTABLE_PAGE` 三端错误映射与设计器「规则页签 → 页面规则 / 关键元素」UI；现有实现允许页面规则引用 `pageIndex` / `totalPages`，仅用于旧模板兼容。
2. **容器布局**：`packages/core/src/render/html-container.ts` 中 `div` 当前恒走 `layoutDivItems` 网格/行列排布，没有绝对定位模式；`cell` 通过 `childLayout: 'absolute' | 'flow'` 支持绝对定位与旧单轴流式。`div` 现有 `direction/columns/gapX/gapY/wrap/fixedColumns/fixedRows/paginationMode` 字段不能在开启 `flowLayout` 时继续生效。
3. **共享可切页块内核**：`packages/core/src/render/paged-block.ts`（`planPagedBlockSlices`）已抽取表格与动态容器的预算/行组切片逻辑，可复用于流式项边界分页与表格按行跨页。
4. **现有编组与同页能力**：非表格元素已有 `pagination.keepWithNext`；顶层绝对定位元素已有 `options.groupId` 显式编组。它们面向旧路径，不能直接表达“规则隐藏后仍保留的流式同页组”。
5. **旧动态收缩与静态可见性**：`pipeline.ts` 目前在单份与多页渲染中调用 `compactDynamicLayout`；静态 `options.visible === false` 当前未在渲染端拦截。为了严格零回归，这两项旧行为只对未声明 `dataSourceVersion: 2` 的旧模板保留，新代际才启用新语义。
6. **批量输出现状**：当前批量打印把多份合并为一个文档，任一份抛 `PrintFailure` 中断整批；新设计需要显式 `batchMode`，新批量入口默认按份独立输出，旧接口未传参数保持兼容。
7. **新代际标记**：已确认线上没有声明 `dataSourceVersion: 2` 的存量模板，因此复用 `dataSourceVersion: 2` 作为新语义开关不会破坏旧模板。

### 核心设计原则

- **最终出纸第一**：设计器、Demo、错误处理均服务于浏览器预览、服务端渲染、桌面客户端导出与批量打印的最终正确性。
- **严格零回归**：未声明 `dataSourceVersion: 2` 的旧模板继续走原管线，保留旧容器布局、旧 `compactDynamicLayout`、旧页面级页码规则、旧静态 `visible`、旧空白页行为与旧 `cell.childLayout: 'flow'`。
- **新代际统一**：声明 `dataSourceVersion: 2` 的模板统一启用新页面显隐、静态可见性、流式布局、同页组、空白页移除与批量输出语义。
- **单向分层**：流式排版、同页组、溢出检测、空白页判定全部在 `packages/core` 纯 TS 同构实现；`canvas` 消费 core 算法；`render`、`client` 做协议与错误映射。
- **单位铁律**：模型与纸面输出使用 `mm`（坐标、宽高、间距、内边距）与 `pt`（字号、线宽），禁止 `px`；画布 DOM 测量经 `packages/core/src/unit-system.ts` 换算回 `mm`。
- **复用规则语言**：不新增第二套规则语法；新代际收紧页码条件与 `printOn` 的使用范围。

---

## 二、数据模型与契约设计

### 2.1 新代际与流式布局配置

- 新代际模板：`TemplateData.dataSourceVersion === 2`。单页模板以模板自身字段为唯一标记；多页模板以 wrapper 顶层 `dataSourceVersion: 2` 为唯一标记，由 `normalizeTemplate` 下发到每个设计页；设计页上的值与顶层冲突时契约报 `TEMPLATE_GENERATION_CONFLICT`。
- 仅新代际模板允许使用 `div.options.flowLayout`；旧模板不得被自动写入该字段或自动升级到 v2。
- `cell` 不新增 `flowLayout`；现有 `cell.childLayout: 'flow'` 继续走旧模板路径，不接入新引擎、不参与本需求的流式验收。
- `flowLayout` 仅挂在 `div` 上：

```ts
export type ContainerFlowMode = 'singlePage' | 'autoPaginate'
export type ContainerFlowAlign = 'left' | 'center' | 'right'

export interface ContainerFlowLayout {
  /** 缺省或 false 保持 div 原网格/行列布局 */
  enabled: boolean
  /** 单页流式（默认）| 自动跨页续排 */
  mode?: ContainerFlowMode
  /** 相邻可见流式项统一纵向间距（mm，>= 0，默认 0） */
  gap?: number
  /** 流式项在容器可用宽度内的水平对齐（默认 'left'） */
  align?: ContainerFlowAlign
}
```

字段约束：

| 场景 | 规则 |
| --- | --- |
| 所在代际 | 仅 `dataSourceVersion: 2` 模板；使用 `flowLayout` 必须声明 v2 |
| 所在元素 | 仅 `div`；`cell` 配置 `flowLayout` 契约报错 |
| `enabled !== true` | 保持现有 `div` 网格/行列布局与编辑方式；关闭后回到该布局，不宣称恢复绝对定位 |
| `enabled === true` | 默认 `mode: 'singlePage'`、`gap: 0`、`align: 'left'`；放开 `div` 直接子元素类型约束，允许全部内置元素与容器 |
| 与旧 `div` 字段关系 | 开启流式时 `direction/columns/wrap/gapX/gapY/fixedColumns/fixedRows/paginationMode` 作为休眠配置保留并忽略，不写回删除；设计器隐藏并禁用这些字段，关闭流式后恢复使用，不因同时存在报错 |
| 自动跨页作用域 | `mode: 'autoPaginate'` 仅允许页面顶层正文 `div`；嵌套流式容器、页眉页脚、固定/重复区域仅允许 `singlePage` |
| 自动跨页位置 | `autoPaginate` 容器必须是所属设计页最后一个非固定正文块；页眉、页脚、`fixed`、`repeatOnEveryPage` 不计入该限制 |

### 2.2 同页组持久化模型

旧的 `keepWithNext` 链在规则隐藏过滤后会丢失“组内表格不可拆”的信息，因此流式同页组改用持久成员标识：

- 流式项可带 `options.flowGroupId?: string`；同一组的所有成员共享同一个非空 ID，且在原始 `children` 顺序中必须连续。
- 组首为原始 `children` 顺序中该组的第一个成员；`pagination.breakBefore` 仅允许配置在组首，作为组级属性，不表示单个元素属性。
- 可见性过滤不改变组关系和组首定义：只要组内仍有至少一个可见成员，`flowGroupId`、表格不可拆属性和组首 `breakBefore` 继续生效；整组均不可见时组失效，组前换页取消。组首元数据从原始模板 `children` 读取；即使组首是展开 0 个实例的循环容器，只要组内仍有可见成员，其 `breakBefore` 仍按原组头执行。
- 带 `dataSource` 的循环容器作为直接子元素并带 `flowGroupId` 时，展开出的每个运行实例继承该模板项的 `flowGroupId`；未设置时各实例独立成项。设计器对可能随数据量变大的循环组给出组过高风险提示。
- 旧顶层绝对定位元素的 `pagination.keepWithNext` 与 `options.groupId` 保持原语义，不用于流式同页组；流式容器内出现 `keepWithNext` 时给出契约诊断并提示改用 `flowGroupId`，不得替代 `flowGroupId`。
- 表格进入同页组后整表不可拆，即使其他成员全部隐藏，剩余表格仍按组内表格处理，不再按行跨页、不重复表头。

### 2.3 流式项展开与顺序

- 顺序严格取流式容器原始 `children` 顺序，不按 `top`/`left` 排序。
- 静态直接子元素：一个子元素一个流式项。
- 带 `dataSource` 的直接子容器 `div`：按数据实例展开为多个流式项，每个实例独立参与规则显隐、补位与分页；每个实例生成稳定运行键（父路径 + 循环索引 + 模板元素 ID），供测量、坐标和错误定位复用。
- 流式容器自身配置 `dataSource`：每个数据项作为一个流式项，其内部子元素保持该容器的原有布局口径。
- `table`、`flowList`：整项参与外层流式队列，内部数据源、行、单元格不向父级队列展开；内部行/单元格显隐只影响自身测量高度。
- 嵌套流式容器：先完成内部单页排布并汇总高度，再作为一个流式项参与外层排布。

### 2.4 坐标、宽度与关闭恢复

- 不覆盖流式项原有 `options.left` / `options.top`；运行时与画布用 `computeFlowLayout(container, ctx)` 产出派生坐标 `renderLeft/renderTop/renderWidth/renderHeight`。
- 拖拽调序只重排 `div.options.children` 顺序；拖拽调宽更新 `options.width`，受容器可用宽度约束；容器渲染高度由内容计算，不写回 `options.height`。
- 关闭 `flowLayout` 后回到 `div` 原网格/行列布局，旧网格字段在流式态不被删除；用户主动修改的顺序与宽度保留，支持 `undo/redo`。
- 不变量：同一流式容器内相邻可见流式项边界不得相交；静态非法尺寸由契约按 `FLOW_ITEM_INVALID_GEOMETRY` 诊断，测量后相交由运行时按 `FLOW_LAYOUT_INVALID` 阻断。

### 2.5 契约校验（`packages/contract`）

1. `flowLayoutSchema`：`enabled: z.boolean()`、`mode: z.enum(['singlePage', 'autoPaginate']).optional()`、`gap: z.number().finite().min(0).optional()`、`align: z.enum(['left', 'center', 'right']).optional()`。
2. `ElementOptions` 增加 `flowGroupId?: string`；`pagination` schema 增加 `breakBefore?: boolean`。
3. 结构化诊断（文案走 `core/i18n`）：
   - `FLOW_INVALID_GAP`：`gap < 0` 或非有限数；
   - `FLOW_REQUIRES_DATASOURCE_V2`：使用 `flowLayout` 但未声明 `dataSourceVersion: 2`；
   - `FLOW_LAYOUT_NOT_SUPPORTED_ON_CELL`：`cell` 配置 `flowLayout`；
   - `FLOW_AUTO_PAGINATE_INVALID_SCOPE`：`autoPaginate` 用于非顶层正文 `div`、嵌套容器、页眉页脚；
   - `FLOW_AUTO_PAGINATE_NOT_LAST_BLOCK`：`autoPaginate` 容器之后存在同页非固定正文元素；
   - `FLOW_GROUP_ID_INVALID`：`flowGroupId` 出现在非流式项、同组不连续、组首缺失；
   - `FLOW_LEGACY_KEEP_WITH_NEXT_IN_FLOW`：流式容器内配置旧 `pagination.keepWithNext`，提示改用 `flowGroupId`；
   - `FLOW_BREAK_BEFORE_INVALID_SCOPE`：`breakBefore` 配置在单页流式、非组首或非流式元素；
   - `FLOW_NESTED_PAGINATION_UNSUPPORTED`：流式队列内嵌套 `div` 使用 `paginationMode: 'dynamic'` 或 `flowList` 使用 `flowLayoutMode: 'dynamic'`；
   - `FLOW_PRINT_ON_FORBIDDEN`：正文流式项使用非 `all` 的 `printOn`；
   - `FLOW_ITEM_INVALID_GEOMETRY`：契约层可判定的负边距、非有限尺寸等静态非法几何；测量后产生的项相交或组边界破坏由运行时以 `FLOW_LAYOUT_INVALID` 阻断，不由契约层猜测；
   - `FLOW_PAGENUMBER_AUTOSIZE_FORBIDDEN`：正文流式项中展示页码/总页数的元素使用 `autoWidth`、`autoHeight` 等自动尺寸；
   - `TEMPLATE_GENERATION_CONFLICT`：多页 wrapper 顶层与设计页 `dataSourceVersion` 冲突；
   - `PAGE_NUMBER_RULE_FORBIDDEN`：新代际页面级规则或正文流式项的 `rules` / `dynamic` 表达式引用 `pageIndex` / `totalPages`；页码元素与纯展示页码的文本不受此限。
4. 历史模板不触发新代际诊断，继续走旧契约语义；使用 `dataSourceVersion: 2` 后执行全部新校验。
5. 同步更新 `skills/worm-print/scripts/template/validate_template.py`，并运行 `npm run skills:sync` 同步镜像。

### 2.6 批量输出参数模型

- 新批量入口增加 `batchMode: 'separate' | 'merged'`，新入口默认 `'separate'`；为兼容既有调用，`/render/pdf`、`print.submit` 未携带该参数时保持原合并行为，通过接口版本化或显式参数迁移到新语义后默认 `'separate'`。
- `separate` 返回逐份结果数组（按 `copyIndex` 排序）：每份包含成功文档/输出引用，或失败错误码与定位详情；某份 `NO_PRINTABLE_PAGE` 在新代际按失败份记录，不静默跳过。
- 新服务端批量端点（版本化，例如 `POST /render/batch`）请求包含模板/数据、`outputFormat`（`pdf` / `ofd`）与 `batchMode`：
  - `merged` 成功返回单个二进制文件，失败返回 HTTP 422 JSON 与 `failedCopies`。
  - `separate` 返回 `multipart/mixed`：首个 `application/json` 部为按 `copyIndex` 排序的结果清单，成功份后附对应二进制文件部，失败份仅含错误元数据；全部成功返回 200，部分成功返回 207，全部失败返回 422。
- 桌面客户端内部 API 返回等价的 `BatchRenderResult[]`；`print.submit` 在 `separate` 模式下返回逐份 `jobs: Array<{copyIndex, jobId, error?}>`，`merged` 模式保持单个 `jobId`。
- `merged` 返回单个合并文档；任一份失败则整体失败，返回 `failedCopies` 清单，不返回缺份文档。合并文档内每份数据保持独立页码作用域，`pageIndex` / `totalPages` 在每份内重算，不跨份累计。
- 单份场景忽略 `batchMode` 或等价按单份处理。
- 同步批量沿用现有 `MAX_BATCH_COPIES === 500` 上限，超限直接拒绝；本轮只定义协议与类型，不实现异步任务；预留任务 ID、状态、进度、取消/恢复字段，不在本期落地。
- `separate` 的隔离只覆盖渲染与文档生成；静默打印提交后的打印机离线、卡纸、取消属于物理打印任务状态，独立回报。`PrintOptions.copies` 作用于每份输出文档：`merged` 模式整份合并文档重复打印 `copies` 次（如 A、B 两份、`copies=2` 为 A-B-A-B），`separate` 模式每份独立文档各打印 `copies` 次（为 A-A-B-B）。

---

## 三、核心引擎设计（`packages/core` 同构实现）

### 3.1 管线编排

新代际模板（`dataSourceVersion: 2`）走以下编排：

1. **数据绑定**：`bindData` 展开循环与流式项队列；静态 `options.visible === false` 作为初始隐藏；执行元素/容器 `rules`、`dynamic` 的非页码规则求值。
2. **设计页显隐**：按设计页执行 `evaluatePageVisibility`；新代际页面规则不含 `pageIndex` / `totalPages`，可在测量前判定；隐藏设计页直接跳过渲染、测量、流式排布与错误判定。
3. **测量**：按 3.2 测量协议完成宽度收缩与高度测量；生成每个流式项的测量结果与表格行切片数据。
4. **流式排布**：`resolveFlowContainers` 自底向上计算嵌套容器固有高度、可见项派生坐标、同页组边界与重叠诊断数据；此阶段不按“当前页剩余空间”判定单页溢出。
5. **跨页分页**：`autoPaginate` 容器按流式项边界与同页组分页，为每个流式项分配最终物理页与槽位；普通表格按行跨页并重复表头；同页组内表格整表不可拆；单项或组固有高度超过整页可用高度时抛出 `FLOW_ITEM_TOO_TALL` / `FLOW_GROUP_TOO_TALL`。嵌套在自动跨页项内的单页流式容器作为整项参与分页，不提前按当前页剩余空间判 `FLOW_OVERFLOW`。
6. **单页溢出校验**：对不处于自动跨页项内部的单页流式容器，在最终页位按页面与固定父容器有效边界判定 `FLOW_OVERFLOW`；处于自动跨页项内部的单页容器随外层项落位后再按同一规则复核边界，整项过高由外层分页按 `FLOW_ITEM_TOO_TALL` 处理。
7. **空白页移除与页码重排**：移除新代际无可见正文的物理页（纯空白设计页例外），按最终剩余页重排页码；`fixed` / `repeatOnEveryPage`、页眉页脚等页面装饰不计有效正文；其页码视觉或显隐规则按最终页序求值。
8. **输出**：`generateHtml` / `toPdf` / 批量输出按 `batchMode` 组织。

旧模板（未声明 `dataSourceVersion: 2`）完全走现有管线：`compactDynamicLayout`、两阶段页面显隐（含 `pageIndex` / `totalPages`）、旧空白页行为、旧静态 `visible` 行为、旧 `cell.childLayout: 'flow'` 与现有分页逻辑不变。

### 3.2 测量协议

core 排布函数本身不依赖 DOM，但必须统一消费测量结果：

1. **构建运行实例与稳定键**：按 2.3 展开流式项，为静态项、循环实例、嵌套容器生成稳定键；同步完成静态/规则可见性过滤，但保留原始组关系与原始顺序。
2. **自顶向下确定宽度**：从页面和容器链计算每层可用宽度；流式项超出容器可用宽度时以收缩宽度作为测量宽度，不放大。
3. **离屏测量**：运行态使用浏览器预览 / `render` / 客户端各自的测量会话，但必须加载同一套模板字体声明与 `@font-face` 资源、同一份页面 CSS 与样式；测量 HTML 的宽度、盒模型、字体、行高、内边距与最终 HTML 一致。表格取得行高与切片数据；`flowList` 取整项高度；嵌套流式容器按内部流式排布递归测量高度。
4. **自底向上汇总**：嵌套容器高度汇总后作为外层单个流式项高度；同页组内表格改用整表测量高度，忽略行切片。
5. **排布与校验**：`computeFlowLayout` 使用测量结果产出派生坐标、同页组、溢出与重叠诊断；canvas 设计器使用当前画布 DOM 高度换算 `mm` 喂入同一函数，出纸态真实测量仍为最终权威。测量高度统一按 `0.01mm` 量化，分页边界判定使用同一容差。
6. **三端一致性基线**：服务端 `render` 与桌面客户端使用固定 Chromium 版本/字体快照作为出纸权威；浏览器预览在相同渲染/测量版本、相同字体资源与相同量化规则下必须与权威结果一致；版本不一致时预览明确提示“测量基线不同”，以服务端/客户端结果为准，不静默展示不同页数。循环实例、表格切片与嵌套容器的测量键不得冲突。

### 3.3 流式排版算法（新建 `packages/core/src/render/flow-layout.ts`）

1. **可见性**：容器自身隐藏时整棵子树折叠，实体高度为 0，不参与外层占位与错误判定；项按静态 `visible` 初始值叠加 `rules` / `dynamic` 结果求最终可见性，祖先隐藏向下传播；正文流式项出现非 `all` 的 `printOn` 时记录 `FLOW_PRINT_ON_FORBIDDEN`。
2. **队列构建**：按原始 `children` 顺序构建流式项；循环子容器按数据实例拆项并继承模板项的 `flowGroupId`；`table`/`flowList` 整项；嵌套流式容器递归排布后作为一项；流式队列中的嵌套 `div` 不启用 `paginationMode: 'dynamic'`、`flowList` 不启用 `flowLayoutMode: 'dynamic'`，契约报 `FLOW_NESTED_PAGINATION_UNSUPPORTED`。原始 `flowGroupId` 和组首 `breakBefore` 绑定在项上保留，不因后续可见性过滤丢失。
3. **容器高度与外部关系**：容器渲染高度由可见项累计高度、间距与内边距决定；不修改同页绝对定位兄弟元素坐标。单页流式容器与同页非固定元素重叠记录告警不阻断；`autoPaginate` 容器后的非固定正文元素由契约与设计器阻断。
4. **纵列定位**：游标 `cursorY = padding.top`；对每个可见项计算 `renderWidth = Math.min(item.width, innerWidth)`、`renderLeft`（左/中/右对齐）、`renderTop`，累计 `gap` 与项高；契约层拦截静态非法尺寸（`FLOW_ITEM_INVALID_GEOMETRY`），测量后实际边界相交或同页组边界破坏输出 `FLOW_LAYOUT_INVALID` 并阻断，不允许仅告警继续出纸。
5. **同页组**：按原始 `flowGroupId` 与原始顺序识别组和组首；可见性过滤后组内只要仍有可见项，组继续存在：
   - 组内可见项作为不可拆块，当前页空间不足整组移到下一页；
   - 组首 `breakBefore === true` 时组前强制换页；
   - 表格在组内保持整表不可拆，即使其他成员全部隐藏；
   - 组内全部项不可见时组失效、换页取消。
6. **单页溢出边界**：计算容器内容底边后，取 `min(页面内容区底边, 最近固定边界父容器内容区底边)` 作为有效边界；父容器可自动增高时先将高度向上传递，再按更高层边界判定。单页容器处于自动跨页项内部时不由本阶段提前判定，按 3.1 在外层分页落位后复核；超过边界抛出 `FLOW_OVERFLOW`，`details` 增加 `boundary: 'page' | 'container'` 与父容器定位。
7. **页码/属性守卫**：新代际正文流式容器及后代的 `rules` / `dynamic` 表达式禁止使用 `pageIndex` / `totalPages`，并禁止非 `all` 的 `printOn` 改变显隐；页码元素和纯展示页码的文本内容仍允许输出页码，但必须使用固定宽高，禁止 `autoWidth` / `autoHeight`，契约报 `FLOW_PAGENUMBER_AUTOSIZE_FORBIDDEN`；页眉、页脚、固定/重复元素沿用现有非流式页码规则能力。

### 3.4 自动跨页续排

1. **分页适配器**：复用 `planPagedBlockSlices`，新增 `FlowContainerPagedAdapter`；普通流式项按项边界，同页组作为更大不可拆单元。
2. **可用高度**：首页保留容器设计 `top`，可用高度 = 页面正文区底边 − 容器设计 `top` − 首页顶部重复/固定占用；续页从正文区顶部（页眉、页脚、重复区、固定元素与 `safetyMargin` 扣除后）起排。单项超高判定中的“整页可用高度”取续页完整正文可用高度；首页因设计 `top` 变短的剩余空间只决定是否换到续页，不作为 `FLOW_ITEM_TOO_TALL` 阈值。
3. **表格**：普通队列中的表格委托既有表格分页器按行跨页并支持重复表头；同页组中的表格按整表一个不可拆块，不切片、不重复表头。
4. **错误**：
   - 单项高度 > 整页可用高度：`FLOW_ITEM_TOO_TALL`，`details` 含 `pageIndex/containerId/itemId/heightMm/availableMm`；
   - 同页组总高 > 整页可用高度：`FLOW_GROUP_TOO_TALL`，`details` 含 `pageIndex/containerId/groupHeadId/groupHeightMm/availableMm`。
5. **组前换页**：遇到可见组首 `breakBefore` 时先结束当前页；若组后无可见项，产生的空页由 R7 移除。
6. **续页框架**：续页沿用所属设计页的纸型、页边距、页眉和页脚；每页固定元素与 `repeatOnEveryPage` 元素按现有规则落在续页上，流式容器从页眉与重复区下的正文区起始位置开始；流式容器在每张续页按切片高度重绘容器边框、背景与内边距，内容在容器内容区中继续排。
7. **回填**：隐藏项在队列构建阶段已过滤但保留组关系；后续可见项与组自然前移回填。

### 3.5 多页模板、空白页与兼容路径

- `prepareMultiCopy` 中每个设计页独立绑定、测量、分页；页面规则先按业务数据评估，隐藏设计页跳过测量/流式/错误判定。
- 一个设计页内的 `autoPaginate` 容器可生成 1..N 张物理页，均归属该设计页，不向其他设计页接力；续页继承设计页显隐。
- 空白页判定 `hasVisibleBodyContent(layout, bound)` 只检查正文区可见元素/切片，排除页眉、页脚、页码、背景、水印，以及正文区中的 `fixed` 与 `repeatOnEveryPage` 元素；这些页面装饰按页码规则的显隐不参与空白页判定，避免循环。新代际由静态/规则显隐、流式减少、同页组移动、续排或组前换页产生的无可见正文物理页移除，全部移除抛 `NO_PRINTABLE_PAGE`。
- 单个设计页正文 `elements` 为空时保留 1 页空白预览，不抛 `NO_PRINTABLE_PAGE`；设计页存在正文元素但全部隐藏时移除页面。
- 旧模板维持既有空白页行为、既有 IL6DW0 断言、旧静态 `visible` 行为与旧 `compactDynamicLayout`；新代际测试新增 R7 断言，不修改旧断言来掩盖零回归。

---

## 四、三端错误码与批量输出（R5、R6、R9、R12）

沿用 `NO_PRINTABLE_PAGE` 传播链，`PrintFailureCode` 新增 4 个错误码：

| 错误码 | 触发场景 | `services/render` HTTP | 客户端与协议 | MCP 提示 |
| --- | --- | --- | --- | --- |
| `FLOW_OVERFLOW` | 单页流式内容超出页面或固定父容器可用边界 | `422` | `ServerErrorCode` 新增，写失败历史与逐份结果 | 缩短内容/调整容器或改用自动跨页模式 |
| `FLOW_ITEM_TOO_TALL` | 自动跨页单个不可拆项高于整页可用高度 | `422` | 同上 | 缩小元素或拆分内容 |
| `FLOW_GROUP_TOO_TALL` | 同页组（含组内表格）高于整页可用高度 | `422` | 同上 | 拆分同页组或缩小内容 |
| `FLOW_LAYOUT_INVALID` | 测量后实际流式项重叠、同页组边界破坏或其他布局不变量失效 | `422` | 同上 | 调整尺寸/间距或修复非法流式配置 |

- `PrintFailure` 扩展 `details`：`copyIndex/pageIndex/containerId/elementId/groupHeadId/boundary/requiredMm/availableMm/overflowMm`。
- `batchMode` 默认语义与兼容：新批量入口默认 `separate`；现有 `/render/pdf`、`print.submit` 未携带 `batchMode` 时保留原合并行为以兼容既有调用，通过接口版本化或显式参数迁移后默认 `separate`。
- **批量模式**：
  - `separate`：每份独立执行，成功份正常产出，失败份记录错误码与定位信息，不生成该份残缺文档；返回按 `copyIndex` 排序的逐份结果；新代际零可见页份按 `NO_PRINTABLE_PAGE` 记为失败份，不静默跳过；旧模板继续沿用跳过零页份的旧行为。
  - `merged`：任一份失败即中止合并并返回失败份清单，不生成缺份或截断文档；合并文档内每份数据保持独立页码作用域（`pageIndex` / `totalPages` 在每份内重算，不跨份累计）。
  - 两种模式均不得静默跳过失败份；`separate` 的成功份不因失败份被阻断。
- **静默打印失败边界**：`separate` 隔离覆盖渲染/文档生成阶段；提交打印机后的离线、卡纸、取消属于物理打印作业状态，独立上报，不能回滚已出纸内容。`PrintOptions.copies` 作用于每份输出文档：`merged` 合并文档整体重复 `copies` 次（A-B-A-B），`separate` 每份独立文档各自重复 `copies` 次（A-A-B-B）。
- **接口协议**：新服务端批量端点采用 2.6 定义的 `multipart/mixed`（`separate`）与单文件（`merged`）协议，HTTP 200/207/422 对应全部成功/部分成功/全部失败；桌面客户端返回 `BatchRenderResult[]`；`print.submit` 在 `separate` 下返回逐份 `jobs`，`merged` 下保持单个 `jobId`。
- **同步上限**：同步批量沿用 `MAX_BATCH_COPIES = 500`，超限直接拒绝；大批量异步仅预留任务 ID、进度、逐份结果、取消/恢复字段，不在本期实施。
- **接口入口**：服务端 `services/render` 的批量渲染 API、桌面客户端 PDF/OFD 导出与静默打印接收同一 `batchMode`；设计器/浏览器预览如复用批量路径同样透传；MCP、插件经 core/render 自动继承。
- **实施边界**：后续先实现小批量同步路径；大批量异步任务仅预留任务 ID、进度、逐份结果、取消/恢复的数据结构，不在本期范围。
- 涉及文件：`packages/core/src/print/errors.ts`、`packages/core/src/client/protocol.ts`、三语 i18n、`services/render/src/http-errors.ts` 与渲染路由、`clients/client/src/main/template-renderer.ts` 与 `print-engine.ts`、`packages/mcp/src/render-tools.ts` 与 `image-tools.ts`。

---

## 五、设计器交互与分层（R1.10、R8、R10）

1. **人群分层**：
   - 默认视图面向业务管理员：展示常用显隐规则、页面状态与业务可读的诊断，不暴露 `flowLayout`、`flowGroupId`、`breakBefore`、`keepWithNext` 等内部字段名。
   - 「高级/布局」区域面向内部实施与技术人员：展示流式开关、模式、间距、对齐、同页组和组前换页等完整配置。
   - 诊断在默认视图给业务原因与修复建议；定位 ID、毫米值、边界类型等放在诊断详情或高级模式。
2. **升级门禁**：旧模板打开流式入口时先提示“升级为新代际（`dataSourceVersion: 2`）会启用新语义”，用户显式确认后才写入；禁止静默升级。
3. **容器属性**：
   - 新代际 `div` 增加「流式布局」：开关、模式（单页/自动跨页）、间距（mm，最小值 0）、对齐（左/中/右）。
   - 开启时隐藏并禁用旧网格/行列字段，关闭后恢复；不提供 `cell.flowLayout`。
   - 流式态拖拽调序用插入指示线，缩放手柄只调宽度；关闭恢复原网格布局与原 `left/top`。
4. **同页组操作**：
   - 多选连续流式项后提供「组成同页组」/「取消同页组」，写入或清除共享 `flowGroupId`；视觉上标出组边界，支持整组拖拽。
   - 组首提供「组前另起一页」开关（`breakBefore`），仅自动跨页模式可用；表格加入组时提示不再按行跨页、不重复表头。
5. **实时测量与告警**：
   - 按 3.2 使用画布 DOM 实测高度换算 mm，实时重排；单页溢出、单项过高、同页组过高、非法间距/重叠、自动跨页容器非最后正文块、整页隐藏与空白页变化即时提示。
   - 流式非法配置与同页组非法配置阻断保存；非流式叠加与单页流式容器与同页非固定元素叠加仅告警。
   - 原有布局区域因隐藏出现大块留白时建议升级并使用流式容器，不自动迁移。

---

## 六、独立示例 Demo 与四宿主接入（R11）

- 新建 `demos/templates/template-health-report-flow.json`，不改写存量体检报告模板；模板声明 `dataSourceVersion: 2`，表达式使用全路径。
- 场景数据通过共享 `SAMPLES` 的可选 `dataPresets` 提供，至少覆盖：
  1. 常规完整报告：多设计页可见、流式按间距排列、绝对定位印章叠加告警。
  2. 整页隐藏与前移重排：隐藏「专项检查」设计页，验证整页及其续页消失、页码与总页数重排。
  3. 多元素隐藏与流式补位：静态 `visible: false`、规则隐藏、循环实例隐藏、嵌套流式区块折叠。
  4. 单页溢出：页面边界与固定父容器边界两类场景验证画布告警与 `FLOW_OVERFLOW`。
  5. 自动跨页续排与空白页移除：长列表跨页、普通表格按行跨页重复表头、续页固定/重复元素与容器边框、末尾空页移除。
  6. 同页组与组前换页：成员部分隐藏后表格仍不可拆、组前 `breakBefore` 强制换页、同页组过高触发 `FLOW_GROUP_TOO_TALL`。
  7. 批量输出：`separate` 模式下失败份隔离、成功份正常输出；`merged` 模式任一份失败整批失败。
- 四宿主 `demos/apps/vue3`、`vue2`、`react`、`jquery` 共用同一模板与 `dataPresets`，由 `samples:demos` 同步；选中带 `dataPresets` 的示例时渲染统一场景数据下拉，切换后更新设计器示例数据、预览与打印数据。
- 浏览器预览、服务端 `render`、桌面客户端 PDF/OFD 导出与静默打印共享同一套 core 语义；验收覆盖 `batchMode` 与逐份结果。

---

## 七、后续实施参考（本轮不执行）

以下计划仅作为文档定稿后的实施参考，本轮不进入编码：

| 阶段 | 范围 | 验收门禁 |
| --- | --- | --- |
| M1 契约与错误码 | `flowLayout`、`flowGroupId`、`breakBefore`、v2 门禁、旧模板契约兼容、三错误码与 i18n、`validate_template.py` | contract / i18n 校验全绿 |
| M2 Core 流式引擎 | 测量协议、单页/自动跨页、同页组持久成员、父容器边界溢出、空白页、旧管线隔离 | core 单测、分页与兼容测试全绿 |
| M3 三端与批量输出 | `render` API、客户端 PDF/OFD/静默打印、`batchMode` 逐份结果、`merged` 失败语义、错误映射 | 三端单测与 Chromium 集成测试全绿 |
| M4 设计器 | DOM 实测重排、分层界面、升级门禁、同页组交互、告警与保存阻断、真实浏览器交互用例 | canvas 类型检查、单测、浏览器用例全绿 |
| M5 Demo 与验收 | 体检报告 7 场景、共享 `dataPresets`、四宿主下拉、E2E、三端一致性、零回归报告 | 四宿主构建/E2E 与全量回归门禁通过 |

大批量异步任务（任务队列、进度、取消、恢复）不在上表实施范围，仅保留 2.6 的数据结构扩展位。

---

## 八、评审闭环

- 所有待确认项均已关闭，需求以 `2026-12-29-rule-engine-flow-layout-requirements.md` 的 D1–D40 为准。
- 本轮只定稿需求与设计文档，不修改业务代码、不新增测试代码。
- 后续如进入实施，先按第七节 M1–M2 建立契约与 core 引擎最小闭环，再推进三端、设计器与 Demo。
