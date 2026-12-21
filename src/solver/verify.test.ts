import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { parseLevel, run, type Level } from '../core'
import { levels } from '../menus/levels'
import { fingerprint, reachability, verify, verifyAsync } from '.'

function row(grid: string, heights = Array(grid.length).fill(0)): Level {
  return { ...levels[0], grid: [grid], heights: [heights] }
}

test('A04, A16 – Richtung der Kante und unerreichbare leere Felder', () => {
  expect(verify(row('>#G')).reason).toBe('unreachable')
  expect(verify(row('>G', [0, 2])).reason).toBe('unreachable')
  expect(verify(row('>G', [2, 0])).status).toBe('passed')
  expect(verify(row('>G#.'))).toMatchObject({ status: 'passed', warnings: [expect.stringContaining('(3, 0)')] })
  expect(verify(row('>>G')).reason).toBe('invalid')
})

test('A24 – einzeln erreichbar, aber keine gemeinsame Route', () => {
  const level = row('*>G', [0, 2, 0])
  expect(reachability(level)).toEqual({ errors: [], warnings: [] })
  expect(verify(level)).toMatchObject({ status: 'failed', reason: 'exhausted' })
})

test('A33 – der lange Aufruf ist nur in B erlaubt', () => {
  const report = verify({ ...row('>...G'), mainSlots: 1, functionSlots: [2, 4] })
  expect(report.program).toEqual({ main: ['B'], functions: [[], ['F', 'F', 'F', 'F']] })
})

test('S05 – der letzte Aufruf darf vorzeitig im Portal enden', () => {
  const level = { ...row('>....G'), mainSlots: 2, functionSlots: [3] }
  const report = verify(level)
  expect(report.program?.main).toEqual(['A', 'A'])
  expect(run(level, report.program!).won).toBe(true)
})

test('Ein nicht packbarer Weg lässt die Lösbarkeit offen', () => {
  const level = { ...row('>...G', [0, 0, 0, 0, 1]), mainSlots: 2, functionSlots: [2] }
  expect(verify(level)).toMatchObject({ status: 'unknown', reason: 'exhausted', program: null })
})

test('Treppenlicht – Hinweise werden mit den normalen Regeln geprüft', () => {
  const level = parseLevel(readFileSync('public/levels/treppenlicht.json', 'utf8'))
  expect(verify(level, { hint: { main: ['A', 'A', 'A'], functions: [['L', 'S', 'R', 'F']] } }))
    .toMatchObject({ status: 'passed', cost: 7, nodes: 0 })
  const fallback = verify(level, { hint: { main: ['U'], functions: [[]] } })
  expect(fallback.nodes).toBeGreaterThan(0)
  expect(run(level, fallback.program!).won).toBe(true)
})

test('A10 – Abbruch und Suchgrenze bleiben ungeklärt', async () => {
  expect(verify(row('>G'), { maxNodes: 0 })).toMatchObject({ status: 'unknown', reason: 'limit' })
  const tight = { ...row('>...G'), mainSlots: 1, functionSlots: [4] }
  const fit = verify(tight)
  expect(verify(tight, { maxNodes: fit.nodes - 1 })).toMatchObject({ status: 'unknown', reason: 'limit' })
  const controller = new AbortController()
  controller.abort()
  const report = await verifyAsync(row('>G'), { signal: controller.signal })
  expect(report).toMatchObject({ status: 'unknown', reason: 'cancelled', program: null })
})

test('Höhen und Register gehören zum Fingerabdruck', () => {
  expect(fingerprint(row('>G'))).not.toBe(fingerprint(row('>G', [1, 0])))
  expect(fingerprint(row('>G'))).not.toBe(fingerprint({ ...row('>G'), functionSlots: [2] }))
})

test.each(levels)('Kampagne – $title ohne Hinweis suchen und nachspielen', level => {
  const report = verify(level)
  expect(report.status, report.warnings.join(' ')).toBe('passed')
  expect(run(level, report.program!).won).toBe(true)
  expect(verify(level, { hint: report.program! })).toMatchObject({ status: 'passed', nodes: 0 })
})
