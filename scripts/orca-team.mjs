#!/usr/bin/env node
// 用法：node scripts/orca-team.mjs [validate|status|sync] [选项]
// 团队配置位于 <repo>/.orca/team.json，成员配置位于 <repo>/.orca/members/<id>/member.json。

import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * @typedef {Object} Team
 * @property {number} schemaVersion
 * @property {string} main
 * @property {string[]} members
 * @property {{maxMembersPerTask: number, allowNewMembers: string}} assembly
 */

/**
 * @typedef {Object} Member
 * @property {string} id
 * @property {string} name
 * @property {string} purpose
 * @property {'main'|'member'} role
 * @property {{allowed: string[], default: string}} agents
 * @property {string|null} model
 * @property {string[]} skills
 * @property {string} soul
 */

export const TEAM_SCHEMA_VERSION = 1
export const ALLOW_NEW_MEMBERS_MODES = ['never', 'propose-with-approval']

function readJson(file, label) {
  if (!existsSync(file)) throw new Error(`${label}不存在：${file}`)
  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch {
    throw new Error(`无法解析${label}：${file}`)
  }
}

/**
 * 读取项目级团队配置。
 * @param {string} repoRoot
 * @returns {{ team: Team, members: Member[], souls: Map<string, string> }}
 */
export function loadTeamConfig(repoRoot) {
  const team = readJson(join(repoRoot, '.orca/team.json'), '团队配置')
  const ids = Array.isArray(team.members) ? team.members : []
  const members = []
  const souls = new Map()

  for (const id of ids) {
    const memberDir = join(repoRoot, '.orca/members', id)
    const raw = readJson(join(memberDir, 'member.json'), `成员配置（${id}）`)
    if (raw.id && raw.id !== id) {
      throw new Error(`成员 id 与目录不一致：${id} ≠ ${raw.id}`)
    }
    const soulFile = typeof raw.soul === 'string' && raw.soul ? raw.soul : 'SOUL.md'
    const soulPath = join(memberDir, soulFile)
    souls.set(id, existsSync(soulPath) ? readFileSync(soulPath, 'utf8') : '')
    members.push({
      id,
      name: raw.name ?? '',
      purpose: raw.purpose ?? '',
      role: id === team.main ? 'main' : (raw.role ?? 'member'),
      agents: {
        allowed: Array.isArray(raw.agents?.allowed) ? raw.agents.allowed : [],
        default: raw.agents?.default ?? '',
      },
      model: raw.model ?? null,
      skills: Array.isArray(raw.skills) ? raw.skills : [],
      soul: soulFile,
    })
  }

  return { team, members, souls }
}

/**
 * 校验团队配置，返回中文错误列表（空数组表示合法）。
 * @param {{ team: Team, members: Member[], souls: Map<string, string>, installedAgents?: string[] }} config
 * @returns {string[]}
 */
export function validateTeamConfig({ team, members, souls, installedAgents }) {
  const errors = []

  if (team.schemaVersion !== TEAM_SCHEMA_VERSION) {
    errors.push(`schemaVersion 必须为 ${TEAM_SCHEMA_VERSION}（当前：${team.schemaVersion}）`)
  }

  const ids = Array.isArray(team.members) ? team.members : []
  if (ids.length === 0) errors.push('团队 members 不能为空')
  if (!team.main) errors.push('团队 main 不能为空')
  else if (!ids.includes(team.main)) errors.push(`团队 main「${team.main}」不在 members 中`)
  if (new Set(ids).size !== ids.length) errors.push('团队 members 存在重复成员 id')

  const assembly = team.assembly ?? {}
  if (!Number.isInteger(assembly.maxMembersPerTask) || assembly.maxMembersPerTask <= 0) {
    errors.push('assembly.maxMembersPerTask 必须为正整数')
  }
  if (!ALLOW_NEW_MEMBERS_MODES.includes(assembly.allowNewMembers)) {
    errors.push(
      `assembly.allowNewMembers 必须为 ${ALLOW_NEW_MEMBERS_MODES.join(' / ')} 之一（当前：${assembly.allowNewMembers}）`,
    )
  }

  const seenNames = new Map()
  let mainCount = 0

  for (const member of members) {
    const label = `成员「${member.id}」`
    if (!member.id) errors.push('成员 id 不能为空')
    if (!member.name?.trim()) errors.push(`${label} name 不能为空`)
    if (!member.purpose?.trim()) errors.push(`${label} purpose 不能为空`)

    if (member.role !== 'main' && member.role !== 'member') {
      errors.push(`${label} role 必须为 main 或 member（当前：${member.role}）`)
    }
    if (member.role === 'main') {
      mainCount += 1
      if (member.id !== team.main) {
        errors.push(`${label} 的 role 为 main，但 team.main 是「${team.main}」`)
      }
    }

    const allowed = member.agents?.allowed ?? []
    if (allowed.length === 0) errors.push(`${label} agents.allowed 不能为空`)
    if (new Set(allowed).size !== allowed.length) errors.push(`${label} agents.allowed 存在重复 agent`)
    if (!allowed.includes(member.agents?.default)) {
      errors.push(`${label} 的 agents.default「${member.agents?.default}」不在 allowed 中`)
    }

    if (!souls?.get(member.id)?.trim()) errors.push(`${label} 缺少 SOUL 内容`)

    const nameKey = member.name?.trim().toLowerCase()
    if (nameKey) {
      if (seenNames.has(nameKey)) {
        errors.push(`${label} 与「${seenNames.get(nameKey)}」重名（不区分大小写）`)
      } else {
        seenNames.set(nameKey, member.id)
      }
    }

    if (installedAgents) {
      for (const agent of allowed) {
        if (!installedAgents.includes(agent)) errors.push(`${label} 的 agent「${agent}」未安装`)
      }
    }
  }

  if (mainCount !== 1) errors.push(`团队必须恰好有一个 role 为 main 的成员（当前：${mainCount}）`)

  return errors
}

/**
 * @typedef {Object} Bot
 * @property {string} name
 * @property {string|null} agent
 * @property {string} purpose
 */

/**
 * 解析 `orca bot list --json` 的输出。
 * @param {unknown} raw
 * @returns {Bot[]}
 */
export function parseBotList(raw) {
  const bots = raw?.result?.bots
  if (!Array.isArray(bots)) return []
  return bots
    .filter((bot) => bot && typeof bot === 'object' && typeof bot.name === 'string')
    .map((bot) => ({
      name: bot.name,
      agent: typeof bot.agent === 'string' ? bot.agent : null,
      purpose: typeof bot.purpose === 'string' ? bot.purpose : '',
    }))
}

/**
 * 对比团队成员与现有 Orca bots。
 * @param {Member[]} members
 * @param {Array<{name: string, agent: string|null}>} bots
 * @returns {Array<{id: string, name: string, state: 'present'|'missing'|'agent-mismatch', defaultAgent: string, botAgent: string|null}>}
 */
export function describeDrift(members, bots) {
  const byName = new Map(bots.map((bot) => [bot.name.toLowerCase(), bot]))
  return members.map((member) => {
    const bot = byName.get(member.name.toLowerCase())
    const defaultAgent = member.agents?.default ?? ''
    if (!bot) {
      return { id: member.id, name: member.name, state: 'missing', defaultAgent, botAgent: null }
    }
    const botAgent = bot.agent ?? null
    const allowed = member.agents?.allowed ?? []
    const state = botAgent && !allowed.includes(botAgent) ? 'agent-mismatch' : 'present'
    return { id: member.id, name: member.name, state, defaultAgent, botAgent }
  })
}

/**
 * 生成 `orca bot create --offer` 参数。
 * @param {Member} member
 * @param {{worktree?: string|null}} [options]
 * @returns {string[]}
 */
export function buildBotCreateArgs(member, { worktree } = {}) {
  return [
    'bot', 'create', '--offer',
    '--name', member.name,
    '--purpose', member.purpose,
    '--agent', member.agents.default,
    ...(worktree ? ['--worktree', worktree] : []),
  ]
}

/**
 * 通过 Orca CLI 执行命令，非零退出码抛错。
 * @param {string[]} args
 */
export function defaultRunner(args) {
  const command = process.env.ORCA_CLI_COMMAND || 'orca'
  const result = spawnSync(command, args, { stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error(`${command} ${args.join(' ')} 退出码 ${result.status}`)
}

/**
 * 为缺失成员创建 Orca bots。
 * @param {{members: Member[], bots: Array<{name: string, agent: string|null}>, only?: string|null, dryRun?: boolean, worktree?: string|null, runner?: (args: string[]) => void, log?: (line: string) => void}} options
 * @returns {number}
 */
export function runSync(options) {
  const {
    members,
    bots,
    only = null,
    dryRun = false,
    worktree = null,
    runner = defaultRunner,
    log = console.log,
  } = options

  let target = members
  if (only) {
    target = members.filter((member) => member.id === only)
    if (target.length === 0) {
      log(`错误：没有 id 为 ${only} 的成员`)
      return 1
    }
  }

  const memberById = new Map(members.map((member) => [member.id, member]))
  let failed = false

  for (const entry of describeDrift(target, bots)) {
    if (entry.state === 'present') continue
    const member = memberById.get(entry.id)

    if (entry.state === 'agent-mismatch') {
      const allowed = member?.agents?.allowed ?? []
      log(
        `警告：成员「${entry.name}」的 bot agent 为 ${entry.botAgent}，不在 allowed（${allowed.join(', ')}）中，跳过`,
      )
      continue
    }

    const args = buildBotCreateArgs(member, { worktree })
    if (dryRun) {
      log(`orca ${args.join(' ')}`)
      continue
    }

    try {
      runner(args)
    } catch (error) {
      failed = true
      log(`错误：创建 bot「${member.name}」失败：${error.message}`)
      log(`请手动执行：orca ${args.join(' ')}`)
    }
  }

  return failed ? 1 : 0
}
