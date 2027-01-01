# 待办任务

> 来源：Gitee 未关闭 Issue（2026-12-29 核对，共 9 条）与用户新增待办。按实施难易与歧义程度排序；歧义较大或方案未定的任务标记「⏸ 搁置」，待明确后再排期。

## 优先实施

- [x] **体检报告图表整体检查 + 全示例数值数据优化**
  - 来源：用户 2026-12-31 新增（无 Gitee Issue）。
  - 目标：整体检查 `health-report` 示例中的图表（数据、配置、渲染与页面效果）；排查全部示例（`demos/apps/vue3/src/templates.js`、`templates-chart.js` 及对应副本/技能资产）中的数值字段，将全零或占位数据替换为真实感/模拟数据，让表格、图表、汇总、金额等能展示实际效果。
  - 约束：不破坏既有分页、合并、字段路径与契约；同步四宿主示例、print-demo 副本与相关基线/验收断言；保持示例间数据一致。
  - 验收：示例库中数值类字段不再全为零，体检报告图表有有效数据并正常渲染；相关测试与验收脚本通过。
  - 完成：2026-12-31；为 health-report 补全体检指标、异常项、白细胞分类与历年趋势数据并验证 2 个插件图表正常渲染；为综合示例、分页极限、住院结算、称签/价签/库位标签、热敏小票、多页混排、针式三联、快递面单、处方类、数据标签等 18 个示例补齐模拟数值（四宿主 templates.js、print-demo 官方示例副本、技能模板 data.json 同步），全示例零值扫描为 0；`verify-business-scenarios` 85/85、`test:table-compat` 18/18、契约 39/39、print-demo 相关 6/6、`test:demos` 23/23 通过。

- [x] **采购收货单及示例库图片路径统一以斜杠开头**
  - 来源：用户 2026-12-31 新增（无 Gitee Issue）。
  - 目标：`demos/apps/{vue3,vue2,react,jquery}/src/templates.js` 中「采购收货单」（`purchase-receipt`）页脚图片 `src: 'images/goods-1.png'` 改为 `/images/goods-1.png`，与 `demos/templates/template-purchase-receipt.json` 及其他示例写法统一。
  - 范围：排查模板与示例数据（`demos/`、`skills/`）中所有非完整路径（非 `http(s)://`、`data:`、`{expr}`）的相对图片/资源路径，统一以 `/` 开头；同步四宿主示例及相关注释。
  - 验收：四份 `templates.js` 同 MD5；`node demos/scripts/sync-demo-samples.mjs` 通过；采购收货单示例图片正常加载。
  - 完成：2026-12-31；采购收货单页脚图片改为 `/images/goods-1.png`，四宿主模板与 `sample-url.js` 已同步同 MD5，`npm run test:demos` 23 项通过。

- [x] **中药处方：嵌套容器布局实现 + 实例第二页双方案演示**
  - 来源：用户 2026-12-31 新增（无 Gitee Issue）。
  - 目标：将 `demos/apps/vue3/src/templates.js` 的 `tcm-prescription` 实例改为多页模板（`pages`），用同一份 `drugs` 数据在一个中药处方中演示两种布局实现：第 1 页保留现有 `flowList` 流式排布；第 2 页新增嵌套布局容器布局（`div` 绑定 `dataSource: "{drugs}"`，按 4 列网格/换行排布，子级用 `cell` + 文本展示 `{drugs.name}` 与 `{drugs.spec}`，长药名可跨列/换行）。
  - 约束：不新增或改写字段与数据结构；表达式一律全路径、`dataSource` 写 `{expr}`、新建/升级模板声明 `dataSourceVersion: 2`；遵守表格简化铁律，不为单字段额外套壳；两页页眉、页脚、医嘱、医师与金额区体例一致。
  - 验收：两页共享同一份 `data` / `batchData`，设计器显示两个页签、预览/PDF 按两页输出；通过模板契约校验，并运行 `npm run samples:demos` 同步四宿主示例。
  - 后续可选实现方向：表格 `grid` 网格行、顶层表格 `data` 行循环、容器嵌套表格（`div → table`，同 `prescription-groups`）、表格单元格内嵌循环容器、多页静态分页 + 页面规则。
  - 完成：2026-12-31；`tcm-prescription` 改为双页模板（`version: 1`、`dataSourceVersion: 2`，页名「流式列表布局 / 嵌套容器布局」）：第 1 页保留 `flowList`（显式 `dataSource: '{drugs}'`）；第 2 页新增 `div` 布局容器（`dataSource: '{drugs}'`、`columns: 4`、`autoSpan + maxSpan: 2`），子级 `cell` + 文本展示 `{drugs.name}` 与 `{drugs.spec}`，药名文本与 cell 开启 `autoWidth`，长药名自动跨两列；两页共用同一份 `data`/`batchData` 与一致的页眉页脚、医嘱、医师金额区。浏览器定向验证：设计器显示 2 个页签、预览输出 2 页、（先煎）/（后下）两味长药名跨两列、11 味药均落在两页；`validateTemplateJson` 与 `inspectTemplate` 无 error，四宿主 `templates.js` 同 MD5（`7cdce7f4`），`auto-show-steps.test.mjs` 8/8 通过。后续调整：第 2 页布局容器改为 `paginationMode: 'dynamic'`（随内容增高）、设计高度 8mm，医嘱 `tcm-p2-note` 设计 `top: 20` 紧邻容器设计底边；预览实测容器自动增高至 33.49mm，医嘱紧接其下（68.49mm）并被自动下推，行为与表格一致；四宿主已再次同步，模板校验与版面检查无 error。文字完整度修复：第 2 页剂量文本 `tcm-p2-spec` 关闭 `autoWidth` 并固定为 9mm 宽（原因：`autoWidth` 对 `XXg` 的宽度估算为 6.3mm，实际渲染约 6.91mm，`overflow:hidden` 裁切了字母 `g` 的右侧）；药名仍保留 `autoWidth` 以维持长药名自动跨两列，实测 11 个单元格剂量文本无溢出、跨列布局不变。

- [x] **处方示例整理：评估移除或重构「门诊处方笺」「国标处方笺」，并去掉门诊处方空白区斜线**
  - 来源：用户 2026-12-31 指示（无 Gitee Issue；用户口径「门诊处方签」「国际处方签」，对应仓库现有 `outpatient-prescription` 门诊处方笺与 `national-prescription` 国标处方笺）。
  - 目标一：审查两个处方示例的模板实现与数据结构，当前实现被判定为错误或过度复杂；优先评估直接从示例库移除，或按现有能力改为更简单合理的实现（顶层表格 `data` 行循环 / `grid` 网格行 / 布局容器嵌套表格，避免展平视觉行 `kind` 等为绕渲染限制而生的数据改造），并在实施前确认去留方案。
  - 目标二：去掉「门诊处方笺」下方空白区域的斜线——删除 `demos/templates/template-outpatient-prescription.json` 中 `op-slash`（`rotate: 340` 的 `hline` 元素），同步修正 `demos/apps/vue3/src/templates.js` 中该示例描述里的「防篡改斜线」表述；如保留处方示例，一并评估「以下为空白」文案是否保留。
  - 验收：示例若移除，清理对应的模板文件、`templates.js` 示例与字段/数据引用及文档引用；若重构，保持全路径表达式与 `dataSourceVersion: 2` 规范并通过契约校验；最终运行 `npm run samples:demos` 同步四宿主，并确认设计器/预览/PDF 中门诊处方空白区无斜线。
  - 完成：2026-12-31；按用户确认方案 1 执行：保留门诊处方笺并保留「以下为空白」，移除国标处方笺。删除 `demos/templates/template-outpatient-prescription.json` 中 `op-slash`（`rotate: 340` 的 `hline`）并更新 `templates.js` 描述移除「防篡改斜线」表述；删除 `demos/templates/template-national-prescription.json` 及 `templates.js` 中 `nationalPrescriptionTemplate` import、`NATIONAL_RX_*` 常量与 `national-prescription` 示例定义，四宿主经 `npm run samples:demos` 同步同 MD5。定向验证：门诊处方模板契约校验与版面检查无 error、设计器预览 1 页且无斜线；示例库 27 个示例中 `national-prescription` 已不存在、`outpatient-prescription` 正常，浏览器示例库卡片已无「国标处方笺」且无页面错误。（`CHANGELOG.md` V1.7.0 历史发布记录保留原条目未改写。）

- [x] **费用结算单：保留中文字段 Key 特色测试并补充可见备注**
  - 来源：用户 2026-12-31 指示（无 Gitee Issue）。
  - 现状：`demos/apps/vue3/src/templates.js` 的 `hospital-expense-settlement`（名称「费用结算单」）使用中文作为字段 Key（如 `系统信息`、`住院信息`、`费用明细.项目名称` 等），是验证「中文字段 Key」能力的特色样例。
  - 要求：**不得删除该示例，也不得将中文字段 Key 批量改成英文/拼音**；这是有意保留的产品特色测试。需在数据中或读取模板时可见的备注中写明「本示例为中文作为字段 Key 的特色测试，不可删除或规范化改名」，供后续自动演示优化时识别并继续使用。
  - 落点建议：在示例 `desc` / 代码注释或契约允许的模板顶层可读备注中标注，不破坏模板结构、字段清单与契约校验；若把说明写入 `data`，避免新增会被当成业务字段展示的干扰项。
  - 验收：设计器中「费用结算单」示例完整可打开、字段与中文 Key 表达式正常；备注在示例卡片或读取模板时可见；同步四宿主并确认未被自动清理/重命名。
  - 完成：2026-12-31；保留 `hospital-expense-settlement` 全部 27 个中文字段 Key 与模板结构未改名；在示例 `desc` 与模板定义上方代码注释中补充「本示例为中文作为字段 Key 的特色测试，不可删除或规范化改名」，`desc` 在示例库卡片与搜索索引中可见。`npm run samples:demos` 四宿主同步同 MD5；定向验证契约与版面检查无 error，浏览器示例库卡片显示备注、示例可正常加载（27 字段）并出纸，中文 Key 表达式渲染正常、无页面错误。

- [x] **零售小票：补齐示例数据的数值**
  - 来源：用户 2026-12-31 指示（无 Gitee Issue）。
  - 现状：`demos/apps/vue3/src/templates.js` 的 `thermal-receipt`（零售小票）示例数据中，商品明细的 `items.qty` / `items.price` / `items.amount` 为 `null` 或 `NaN`，订单的 `order.paid` / `order.change` / `order.points` / `order.total` 为 `NaN`，设计器预览、合计行与支付区出现缺失/异常值；`data` 与 `batchData` 都存在。
  - 要求：按模板语义补充合理且自洽的演示数值——每行 `amount = qty × price`（保留两位金额口径），明细 `SUM(amount)` 等于 `order.total`，`order.paid` 与 `order.change` 满足「实付 = 应收 + 找零」，`order.points` 与消费金额口径一致；同时同步 `data` 与全部 `batchData`，保持 `qty` 为整数、金额/单价为数值类型，不使用 `null` / `NaN`。
  - 验收：设计器/预览/PDF 中零售小票明细、合计、支付方式、实付与找零、会员积分均显示正常；运行 `npm run samples:demos` 同步四宿主。
  - 完成：2026-12-31；为 `thermal-receipt` 的 `data` 与 3 条 `batchData` 全部补齐 6 种商品的数量/单价/金额，校验 `amount = qty × price`、`SUM(amount) = order.total`、`paid = total + change`、`points = floor(total)`，`qty` 均为整数且无 `null`/`NaN`；四组订单分别使用现金/微信支付/支付宝并保留合理找零（44.90/50.00/5.10/44 等）。四宿主经 `npm run samples:demos` 同步同 MD5；模板契约与版面检查无 error；浏览器定向预览确认明细、合计 44.90、支付方式现金、实付 ¥50.00、找零 ¥5.10、本次积分 44 均正常显示，无异常标记或页面错误。

- [x] **电池模块标签：恢复第一版字母数字混排的条形码数据（含 SN / 无 SN 两版）**
  - 来源：用户 2026-12-31 指示（无 Gitee Issue）。
  - 现状：`demos/apps/vue3/src/templates.js` 的 `battery-module-label`（电池模块标签·含 SN 条码）与 `battery-module-label-no-sn`（电池模块标签·无 SN 标签格）两个示例中，条形码单元格 `cell-bml-5-2` 的 `formatter` 当前均为纯数字占位 `000000000000000000000000`，丢失了第一版的字母数字混排形态。
  - 要求：恢复第一版条形码数据 `054PC070S050M1G32Q500055`（见初始提交 `b45a1b4`，字母数字混排的虚拟值即可），两个版本同步修改；保留 `CODE128`、`barWidth: 3`、`barHeight: 7`、`printerDpi: 203` 及两版原有字号/跨列差异，用于体现条形码编码优化能力。
  - 验收：含 SN 与无 SN 两个示例在画布/预览/PDF 中条形码均以字母数字混排内容正常生成、可扫描且不超出单元格；运行 `npm run samples:demos` 同步四宿主。
  - 完成：2026-12-31；将 `battery-module-label` 与 `battery-module-label-no-sn` 的 `cell-bml-5-2` formatter 由纯数字占位 `000000000000000000000000` 恢复为 `054PC070S050M1G32Q500055`，保留 `CODE128`、`barWidth: 3`、`barHeight: 7`、`printerDpi: 203` 以及两版 `barFontSize` 14/10 与 `colspan` 3/4 差异；四宿主经 `npm run samples:demos` 同步同 MD5。模板校验通过；浏览器定向预览确认两版各输出 1 页、条码 SVG 均按字母数字混排内容生成（`textContent` 为 `054PC070S050M1G32Q500055`）且未超出单元格，无页面错误。

- [x] **属性台布局容器设置：优化「分页模式」字段名称与下拉选项说明**
  - 来源：用户 2026-12-31 指示（无 Gitee Issue；用户口径「台中布局」中「容器的分页模式」）。
  - 现状：布局容器（`div`）属性台「布局容器设置」分组中该字段 i18n 键为 `containerProps.paginationMode`，中文当前显示「分页模式」，下拉选项为「固定外框」/「动态分页（仅顶层）」；表达偏内部实现术语，难以直观看出它控制容器高度与是否跨页。
  - 要求一（字段名称）：改为更能体现「容器高度如何确定、是否跨页」含义的名称；候选推荐「容器高度模式」或「容器高度」，并同步更新提示文案（tooltip）使含义清晰。
  - 要求二（下拉选项）：重写两个选项的中文说明，明确固定档为「固定高度（不随内容增高，超出一页按溢出处理）」、动态档为「随内容增高（仅页面顶层，满页自动续页）」；同步三语（`shell-zh.ts` / `shell-en.ts` / `shell-th.ts`）及 `locale-keys.json`。
  - 范围：`packages/core/src/i18n/messages/shell-*.ts`、`packages/canvas/src/shell/property-panel.ts`、相关 tooltip/帮助文档与测试期望（如 `container-ui.spec.ts`）；不改变 `paginationMode` 字段值与渲染/分页行为。
  - 验收：属性台显示新字段名与下拉说明；中/英/泰三语齐全；`npm run verify:i18n`、相关 canvas 测试与构建通过。
  - 完成：2026-12-31；`containerProps.paginationMode` 中文改为「容器高度模式」（英文 `Container height mode`、泰语 `โหมดความสูงคอนเทนเนอร์`）；下拉选项改为「固定高度（不随内容增高，超出一页按溢出处理）」与「随内容增高（仅页面顶层，满页自动续页）」，并同步英/泰译文；更新 `propertyTips.dc-pagination-mode` 及 `dc-fixed-columns` / `dc-fixed-rows` / `dc-overflow` 中“固定外框”旧称（`locale-keys.json` 键名未变无需改）；更新 `container-ui.spec.ts` 与 `i18n-shell.spec.ts` 期望并补充选项文案断言。定向验证：`container-ui.spec.ts` + `i18n-shell.spec.ts` 26/26 通过；`npm run verify:i18n` 全部通过；core 与 canvas 构建通过。未改变 `paginationMode` 字段值与渲染/分页行为。

- [x] **IL5F7V** 表格属性面板：支持增加行与列（首行/首列及首行之前、之后），不依赖右键菜单
  - 链接：https://gitee.com/liulong_oschina/worm-print-platform/issues/IL5F7V
  - 现状：底层 `insertRow` / `insertCol` 已在 `table-matrix` 实现，右键菜单已有入口。
  - 范围：属性面板补齐插入行/列入口与位置语义，复用右键同套校验；同步选区、行类型、合并单元格与列宽。
  - 完成：2026-12-29 已完成（提交 `565a03d`，Gitee Issue 已关闭）；2027-01-01 核对任务清单补勾。

- [x] **IKXY7R** 添加常用静态表格组件
  - 链接：https://gitee.com/liulong_oschina/worm-print-platform/issues/IKXY7R
  - 方向：先做静态表格预设（纯标题行、带底色左右布局等），拖出即带固定行列、样式与示例文案；同时补批量设置行类型的简化入口。
  - 备注：批量设置行类型与 IL5F0J 有重叠，可先按预设口径落地。
  - 完成：2027-01-01；按方案 A 落地静态表格预设卡片（普通 `table` 元素，初始为「标题行表格」与「左右布局表格」两个预设；后续按用户要求精简为单一「静态表格」预设，4×4、纯标题行、白底，不再预设隔列底色），素材台/顶部插入菜单/拖放载荷支持 `elementPreset`；现有表格元素及素材卡更名为「动态表格」（元素定义、默认标题与三语文案同步）。拖入或点击表格类素材/静态预设后弹出「插入静态/动态表格」对话框：静态表格支持列数/行数数值框与 8×8 鼠标拖选网格；动态表格支持列数拖选/数值框、标题行数（默认 1）、行结构预览（标题行/数据行/本页小计/汇总行），「本页小计」默认不勾选、汇总行默认勾选；所有新建表格总宽等于当前页可打印最大宽度、列宽均分、默认行高 8mm；拖放与点击插入的顶层表格默认 X 贴齐内容区左边框（局部 left=0，Y 保留落点/默认值），避免整宽表格向右溢出。插入后属性台「行与列」整合行数（仅静态表格）、列数、逐列列宽与「均分列宽」，列数增加超宽自动等比压缩、静态行增加继承上一行样式，动态表格保留插入行与行属性管理。定向验证：core table-presets / element-capabilities / property-search / table-insert 58/58，canvas 弹窗/素材台/属性台/嵌套表格等定向测试 122/123（唯一失败 table-grid.spec 为 happy-dom 无 window.confirm 的既有环境问题，与本次无关），verify:i18n 全部通过，typecheck 与设计令牌守卫通过；真实 Chromium 验证弹窗拖选、确认插入、属性台改行列/均分列宽与动态行结构预览，无页面错误。

- [ ] **IL6SQD** 画布设计面板增加可配置的字段显示模式：实时预览数据值 / 完整全路径 Key
  - 链接：https://gitee.com/liulong_oschina/worm-print-platform/issues/IL6SQD
  - 现状：画布按 `designData` 求值；已有宿主级 `fieldDisplay` 仅作用于素材台字段行与表达式弹窗。
  - 实施前确认：新增独立属性还是扩展 `fieldDisplay` 语义；是否支持 Key 与预览值同时显示。
  - 验收：仅影响设计态展示，不改变模板 JSON、预览、服务端 PDF 与客户端静默打印产出；三语文案走 `core/i18n`。

## ⏸ 搁置（待确认方案）

- [ ] **IL4SYY** 是否需要新增通用数值格式化函数（千分位 / 补齐位数 / 固定小数位）
  - 链接：https://gitee.com/liulong_oschina/worm-print-platform/issues/IL4SYY
  - 待确认：扩展现有 `MONEY` / `FORMAT` 还是新增函数；函数命名与参数形态；补齐位置（整数部分或最终字符串）。

- [ ] **IL5F0J** 批量设置表格行属性，或统一将表格设为静态表格
  - 链接：https://gitee.com/liulong_oschina/worm-print-platform/issues/IL5F0J
  - 待确认：批量行属性覆盖字段与优先级；静态表格开关对已有 data / subtotal / summary / footer 行的转换口径。

- [ ] **IKWHUY** 是否可以表格动态列
  - 链接：https://gitee.com/liulong_oschina/worm-print-platform/issues/IKWHUY
  - 实质：列级条件显隐（例如打印时按数据决定是否输出色号列）。
  - 待确认：模板契约字段、列宽/合并单元格/跨页规则与三端同构渲染方案。

- [ ] **IKYBK2** 表格增加斜线表头
  - 链接：https://gitee.com/liulong_oschina/worm-print-platform/issues/IKYBK2
  - 待确认：先做单单元格还是包含合并单元格；两段或三段文字；跨页重复绘制；需新增自适应绘制与旋转文字能力。

- [ ] **IKX3XN** 增加页面背景：多页逐页自定义，支持图片或 PDF
  - 链接：https://gitee.com/liulong_oschina/worm-print-platform/issues/IKX3XN
  - 待确认：逐页背景模型（每页独立素材还是整份文档顺序取图）；PDF 转位图还是矢量嵌入。

- [ ] **IL5F0C** 富文本元素、交叉表格与拖拽对齐吸附优化
  - 链接：https://gitee.com/liulong_oschina/worm-print-platform/issues/IL5F0C
  - 范围过大，建议拆分为三条；富文本与交叉表格涉及新元素/契约/渲染/三端同构，拖拽吸附需补具体场景与判定口径。
