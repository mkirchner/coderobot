import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { run, validateLevel, type Basic, type Command, type Program } from '../core'
import { chapters, levels } from './levels'

function route(main: string, fn?: string): Program {
  return { main: [...main] as Command[], functions: fn ? [[...fn] as Basic[]] : [] }
}

const programs = [
  route('FFF'), route('FFFF'), route('FFLFF'), route('FFRFFF'),
  route('UFFF'), route('FSF'), route('LFRFFLFF'), route('FFLSFLSFFLFF'),
  route('FFFUF'), route('FFUFFFFUFFLF'), route('FRSUFSUFLFF'), route('FFLSFRFFRSF'),
  route('LSRFLSRF'), route('AAA', 'SF'), route('AFA', 'RSLF'), route('AAA', 'LSRF'),
  route('UFFARFAFRF', 'SUF'), route('FRSUFFRSUFRF'), route('FLALFFRARS', 'SUF'), route('AFLAFAFRFS', 'FSUF'),
  route('LFSUFFLFFLSS'), route('FFSUFLSFRFSS'), route('FLFFFRFSRFSF'), route('AUFFRSFFRA', 'FSS'),
  route('AAARF', 'RFS'), route('SFAAFLFSLF', 'LFSF'), route('ARARALALA', 'SF'), route('AAASFLAAAS', 'SFR'),
  route('FLAARFFLAARS', 'SUF'), route('FFLFARFSAA', 'SRFF'), route('SFARSFSFARS', 'LSUF'), route('SUFLAAAAF', 'FSFR'),
  route('FFFFF'), route('FRFUFRFFF'), route('FLSUFLSSF'), route('FFRFUFLFUFFF'),
  route('FALFFFFRAFF', 'FUF'), route('FRSUFRSFFF'), route('SUFLAUARSFRA', 'SFF'), route('FUFAAFFARA', 'FUFFF'),
]

test('Zehn Kapitel mit je vier direkt spielbaren Aufgaben', () => {
  expect(chapters).toHaveLength(10)
  expect(levels).toHaveLength(4 * chapters.length)
  expect(new Set(levels.map(level => level.id)).size).toBe(levels.length)
  expect(programs).toHaveLength(levels.length)
})

test('Brücken kommen ab Level 33 in jeder Aufgabe vor', () => {
  expect(levels.slice(0, 32).every(level => !level.bridges)).toBe(true)
  expect(levels.slice(32).map(level => level.bridges?.length)).toEqual([1, 1, 1, 1, 2, 2, 2, 3])
})

test('Level 36 – nach dem Kristall muss der Roboter zurück zum Hebel', () => {
  const level = levels[35]
  expect(run(level, route('FFRFUFRFF'))).toMatchObject({
    event: 'blocked', state: { x: 2, y: 1, collected: [2], raised: [true] },
  })
  expect(run(level, programs[35])).toMatchObject({ won: true, state: { raised: [false] } })
})

test('Level 38 – vertauschte Hebel verlangen den anderen Seitenarm', () => {
  const level = levels[37]
  const [first, second] = level.bridges!
  const swapped = { ...level, bridges: [{ ...first, lever: second.lever }, { ...second, lever: first.lever }] }
  const left = route('FLSUFLSFFF')
  expect(run(level, left).event).toBe('blocked')
  expect(run(swapped, programs[37]).event).toBe('blocked')
  expect(run(swapped, left).won).toBe(true)
})

levels.forEach((level, index) => {
  test(level.id, () => {
    expect(validateLevel(level)).toEqual([])
    expect(run(level, programs[index]!)).toMatchObject({ won: true })
  })
})

test('Level 16 stimmt mit der Beispielkarte überein', () => {
  const sample = JSON.parse(readFileSync('public/levels/treppenlicht.json', 'utf8'))
  expect(levels[15]).toEqual({ ...sample, challengeBudget: null, uniqueness: 'none', requireFunction: false })
})
