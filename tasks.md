# 待办任务

> 只记录**未完成**的工作，完成的直接删除，不留历史。
> 设计依据、验证证据与历史快照在 `docs/superpowers/` 里，本文件只放"还要做什么"。
> 最后更新：2026-12-11

## 本期文档登记

| 文档 | 简介 | 当前状态 |
| --- | --- | --- |
| [采样登记表打印能力统一设计（定稿 v1.1）](docs/superpowers/specs/2026-12-10-sample-registration-unified-design.md) | 采样登记表所需四项通用能力的合并设计：A 表格记录网格（扁平数组 → 每 N 格一组、固定 14 行页组）、B 复选框元素、C 表格单元格容器、D 流式列表复合项。含冲突裁决、影响范围、验收矩阵与风险清单。 | 定稿。本期实现范围 **A / B / C**；D 已迁出，未获 owner 批准不得开发。 |
| [流式列表复合项设计（存档）](docs/superpowers/specs/2026-12-11-flow-list-composite-item-archive-design.md) | `flowList.flowItemTemplate` 的完整设计：项模板数据模型、跨列排布、绑定与复合键、fixed/dynamic 分页、设计器编辑态、契约与 i18n。附迁出原因（A+C 不能等价替代的四处缺口）与散点引用清单。 | **存档，本期不实现。** 仅 owner 明确批准后方可开发。 |

## 未完成任务

### 实现（按依赖顺序）

| 编号 | 任务 | 依据 | 下一步 |
| --- | --- | --- | --- |
| 1 | P1 收尾：把已落地的 `checkbox` / `checkboxLabel` 双类型收敛为单类型 `checkboxLabel`（owner 已裁决），保留空标签纯方框模式，并重跑浏览器回归 | `docs/superpowers/plans/2026-12-11-p1-checkbox-pdca-prompt.md` | worker 已接 follow-up（dispatch `ctx_a37a973c28dd`）；回报后复核并推送 |
| 2 | P2 表格记录网格：`tableRecordGrid{leadingCells,cellsPerRecord}` + `tablePagination.rowsPerPage`，扁平数组分组、页组不可拆、空槽补足 | 定稿 §5、§10.2 | 契约跨字段校验先行，再改 binder 与分页；`tableDesignBottom` 要按展开后的物理行算 |
| 3 | P3 单元格容器：`TableCell.children` + `ElementPath` 寻址 + 原格内容迁移 + MCP 逐元素只读边界 | 定稿 §7、§10.2 | 依赖 P1 的类型已落地；补 `children` 契约 schema，避免 `.catchall` 静默通过 |
| 4 | 采样登记表的**最终模板**本身：字段位置、字号、格线按 PDF 对齐 | 定稿 §1、§13.3；`docs/print-template-requirements/sample-registration-form.pdf` | 设计定稿明确"不是最终模板"，A/B/C 可用后另起模板打磨任务 |

### 验收缺口

| 编号 | 任务 | 说明 |
| --- | --- | --- |
| 5 | 补齐 8 条隔离环境未验证面：A4 PDF 抽查、三端同构、OFD 实际出纸、真实 MCP、画布交互、canvas PARITY、三端出纸、PDF 字节校验 | 现有 188 例只证明逻辑契约；每条随对应能力落地时补证据，不能只用单测结案 |
| 6 | 出纸回归样例：40 条 → 14 行（末行 1 组 + 2 空）、43 条 → 两页、0 条 → 一页空网格 | 定稿 §11.2、§11.6 的手工验收清单，需真实出纸 |

### 需要 owner 拍板（阻塞实现细节）

| 编号 | 待决问题 | 建议 |
| --- | --- | --- |
| 7 | 容器编辑态下，表格列宽/行高手柄是否仍可用 | 建议禁用（最小实现，避免"改一处动全场"） |
| 8 | `checkboxLabel` 在不同 `labelPosition` 下的文本对齐默认值 | 建议 `left` 对齐标签起点、`right` 对齐方框 |
| 9 | `checked` 真值字符集的边界（当前 `true/1/'是'/'Y'`） | 建议维持现状并写进文档，扩字符集走单独需求 |

### 已挂起（不占本期排期）

| 编号 | 任务 | 恢复条件 |
| --- | --- | --- |
| 10 | D 流式列表复合项 | 仅 owner 明确批准；重启前先回答"是否存在同时要求并排多张 + 宽度不等 + 圆角 + 末页不留空框的真实单据"，举不出按 P4-lite 或继续搁置 |

## 维护规则

- 任务完成后从本文件删除，不写"已完成"。
- 新增任务必须能指向依据（spec 章节或 issue），没有依据的先不写。
- 超过两周没动的任务移出本期，放进"已挂起"并写明恢复条件。
