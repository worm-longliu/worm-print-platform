# 待办任务
无论是布局容器、表格还是流式列表，我希望它们的数据源取值都使用表达式进行，将表达式作为唯一的一种数据源确认方案。

此外，还有以下两点需求：
1. 当前的表达式中，需要对分组的数据增加数值 Key 的显示。
2. 所有的数据全部使用全路径进行显示。

我需要你来解决一个问题：能否在兼容历史模板的情况下，让后续所有的模板都按照最新的需求来执行？

## 提示词优化结果文档

- 设计器工作台布局重构提示词优化（三轮讨论＋提示词修订版 v2＋待确认问题清单）：`docs/reports/2026-12-26-designer-layout-prompt-optimization.md`（待 owner 对 Q1/Q4/Q5/Q6/Q7/Q8/Q9 拍板后再用 v2 驱动下游六部分方案设计；本次仅定目标与方案，未改代码）。

## 遗留问题登记

- [x] `testing/harnesses/table-compat` 实际包含 A7 用例，但判据真源 `testing/plans/table-compat.md` 与 `AGENTS.md` 只列 A1–A6；已统一真源与 harness 编号（A7 已补入真源，验收规则已迁入 `worm-print-acceptance`，不再手写编号）。
- [x] 画布设计态循环预览中，布局容器内嵌套表格的第二层明细数组行仍显示表达式占位符（绑定、导出与出纸链路已完成数据插值）；需补齐设计态嵌套表格明细行的样例数据绑定。已按明细行上下文（对齐出纸 `bindTableData` 首条样例作用域与小计/汇总 `rows`）在 `bindPreviewSubtree` 浅绑定中补齐，保持单行模板行结构不展开；显式明细源为空时保留占位原文，未声明明细源时维持外层作用域兼容。
- [x] 测试与验收规则从 `AGENTS.md` 迁出收口到 `.agents/skills/worm-print-acceptance/SKILL.md`，发版前由 `releasing-official-version` 强制加载执行全量门禁；开发期不再强制测试矩阵。