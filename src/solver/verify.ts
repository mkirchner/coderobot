import {
  cost, levelFingerprint, ruleVersion, run, validateLevel, type Level, type Program,
} from '../core'
import { findProgram, reachability } from './search'

export type Options = {
  maxNodes?: number
  hint?: Program
  onProgress?: (nodes: number) => void
}

export type Report = {
  checker: 'witness-v1'
  ruleVersion: string
  fingerprint: string
  nodes: number
  maxNodes: number
  errors: string[]
  warnings: string[]
  status: 'passed' | 'failed' | 'unknown'
  reason: 'found' | 'limit' | 'cancelled' | 'invalid' | 'unreachable' | 'exhausted'
  program: Program | null
  cost: number | null
}

export function fingerprint(level: Level): string {
  return ruleVersion(level) + ':' + levelFingerprint(level)
}

export function pendingReport(level: Level, maxNodes = 1_000_000): Report {
  return {
    checker: 'witness-v1', ruleVersion: ruleVersion(level), fingerprint: fingerprint(level),
    nodes: 0, maxNodes: Number.isSafeInteger(maxNodes) && maxNodes >= 0 ? maxNodes : 0,
    errors: [], warnings: [], status: 'unknown', reason: 'cancelled', program: null, cost: null,
  }
}

/** Schnellprüfung im normalen Modus. Kosten des Zeugen, kein Optimalitätsnachweis. */
export function verify(level: Level, options: Options = {}): Report {
  const report = pendingReport(level, options.maxNodes)
  const errors = validateLevel(level)
  if (errors.length) return { ...report, status: 'failed', reason: 'invalid', errors }
  Object.assign(report, reachability(level))
  if (report.errors.length) return { ...report, status: 'failed', reason: 'unreachable' }

  function success(program: Program): Report {
    return { ...report, status: 'passed', reason: 'found', program, cost: cost(program) }
  }
  if (options.hint && run(level, options.hint).won) return success(options.hint)

  let limited = false
  const result = findProgram(level, () => {
    if (report.nodes >= report.maxNodes) {
      limited = true
      return false
    }
    if (++report.nodes % 4096 === 0) options.onProgress?.(report.nodes)
    return true
  })
  if (limited) return { ...report, reason: 'limit', warnings: [...report.warnings, 'Suchgrenze erreicht.'] }
  if (result.reason === 'found') {
    if (!run(level, result.program).won) throw new Error('Das gefundene Programm konnte nicht nachgespielt werden.')
    return success(result.program)
  }
  if (result.reason === 'no-route') {
    return {
      ...report, status: 'failed', reason: 'exhausted',
      errors: ['Keine gemeinsame Route zu allen Kristallen und zum Portal innerhalb der möglichen Schrittzahl.'],
    }
  }
  return {
    ...report, reason: 'exhausted',
    warnings: [...report.warnings, 'Die gefundene Route passt nicht in die Register. Andere Routen bleiben ungeprüft.'],
  }
}
