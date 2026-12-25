# 待办任务

布局容器中允许嵌套表格
布局容器需要有表格的分页和尾随特性

## 遗留问题登记

- [x] `testing/harnesses/table-compat` 实际包含 A7 用例，但判据真源 `testing/plans/table-compat.md` 与 `AGENTS.md` 只列 A1–A6；已统一真源与 harness 编号（A7 已补入真源，验收规则已迁入 `worm-print-acceptance`，不再手写编号）。
- [x] 画布设计态循环预览中，布局容器内嵌套表格的第二层明细数组行仍显示表达式占位符（绑定、导出与出纸链路已完成数据插值）；需补齐设计态嵌套表格明细行的样例数据绑定。已按明细行上下文（对齐出纸 `bindTableData` 首条样例作用域与小计/汇总 `rows`）在 `bindPreviewSubtree` 浅绑定中补齐，保持单行模板行结构不展开；显式明细源为空时保留占位原文，未声明明细源时维持外层作用域兼容。
- [x] 测试与验收规则从 `AGENTS.md` 迁出收口到 `.agents/skills/worm-print-acceptance/SKILL.md`，发版前由 `releasing-official-version` 强制加载执行全量门禁；开发期不再强制测试矩阵。