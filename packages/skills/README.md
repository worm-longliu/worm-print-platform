<p align="center">
  <strong>@worm-print-platform/skills</strong><br>
  <em>官方技能安装器（CLI + npm 包）</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/npm-v1.7.1-384BFF" alt="npm">
  <img src="https://img.shields.io/badge/node-%E2%89%A518-4B9B4B" alt="node">
  <img src="https://img.shields.io/badge/license-MIT-9A9A9A" alt="license">
</p>

> monorepo 根：[worm-print-platform](https://github.com/worm-longliu/worm-print-platform) · 仓库内技能源码：[`skills/`](../../skills/)

`worm-print-platform` 官方技能安装器。从 GitHub / Gitee 仓库把技能安装到本地项目，让 AI Agent 在开始动手前先读规范、按既定方式接入。

**bin 命令**：`worm-print-skills`（npx 调用 `npx @worm-print-platform/skills` 即可）

## 安装

```bash
# 方式一：npx 调用（推荐）
npx @worm-print-platform/skills <技能名>

# 方式二：全局安装（常用）
npm i -g @worm-print-platform/skills
worm-print-skills <技能名>
```

## 用法

```bash
npx @worm-print-platform/skills <技能名> [选项]

选项:
  --repo <地址>         仓库地址（GitHub / Gitee 均可，缺省时默认双源：
                          github.com/worm-longliu/worm-print-platform →
                          gitee.com/liulong_oschina/worm-print-platform，
                          先 GitHub，失败自动回退 Gitee。支持 owner/repo 简写）
  --dir <目录>          技能根目录，技能装到 <目录>/<技能名>/。默认 .agents/skills
  --force               目标技能目录已存在时覆盖（默认拒绝并报错）
  -h, --help            显示帮助
  -v, --version         显示版本
```

### 示例

```bash
# 安装统一主技能（默认装到 .agents/skills/worm-print/）
npx @worm-print-platform/skills worm-print

# 安装到 qoder 项目级目录
npx @worm-print-platform/skills worm-print --dir .qoder/skills

# 指定仓库地址
npx @worm-print-platform/skills worm-print \
  --repo https://gitee.com/liulong_oschina/worm-print-platform.git

# 覆盖已有技能
npx @worm-print-platform/skills worm-print --force
```

### 退出码（便于脚本与 AI Agent 判定失败类型）

| 码 | 含义 |
| --- | --- |
| 0 | 成功 |
| 2 | 参数错误 |
| 3 | 目标目录已存在（需 `--force`） |
| 4 | 技能名在仓库中未找到 |
| 5 | 仓库操作失败（clone / sparse checkout 出错） |
| 6 | 系统缺少 `git` |

## 仓库内技能

| 技能 | 状态 | 覆盖范围 |
| --- | --- | --- |
| `worm-print` | **唯一有效入口** | L0 路由 → L1 场景专题 → L2 插件独立文档三层渐进式披露：只读探测宿主、逐个澄清需求、宿主接入、三条打印链路、模板生成与校验、MCP、国际化、只读安全体检与官方插件扩展 |
| `worm-print-platform-integration` | **已过时**，仅兼容跳转 | 指向 `worm-print`（不再维护正文） |
| `worm-print-platform-i18n` | **已过时**，仅兼容跳转 | 指向 `worm-print` 的国际化专题 |
| `worm-print-platform-mcp` | **已过时**，仅兼容跳转 | 指向 `worm-print` 的 MCP 专题 |
| `worm-print-platform-security` | **已过时**，仅兼容跳转 | 指向 `worm-print` 的安全体检专题 |

请只安装 `worm-print`；四个 `worm-print-platform-*` 目录仅为历史技能名的兼容入口，后续将移除。技能源码随本仓库分发（`skills/<技能名>/` 目录），安装器会 sparse-checkout 整个目录。

## 手动取用（离线回退）

无 npm / git 环境时，从 [GitHub](https://github.com/worm-longliu/worm-print-platform) 或 [Gitee](https://gitee.com/liulong_oschina/worm-print-platform) 仓库的 `skills/<技能名>/` 目录手动下载，放到 AI 编程工具的技能目录（`.agents/skills/` / `.qoder/skills/` / `.claude/skills/` 等）并重载。

## 开发

```bash
npm run build       # tsup → dist/
npm run typecheck   # tsc --noEmit（pretest）
npm test            # vitest
```

## 相关链接

- [根 README AI Agent 配套技能章节](https://github.com/worm-longliu/worm-print-platform/blob/main/README.md#ai-agent-配套技能)
- [docs/README.md 技能安装方法](../../docs/README.md#技能安装方法提示词第-0-步的通用说明)

## License

[MIT](../../LICENSE)
