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
]

test('Acht Kapitel mit je vier direkt spielbaren Aufgaben', () => {
  expect(chapters).toHaveLength(8)
  expect(levels).toHaveLength(4 * chapters.length)
  expect(new Set(levels.map(level => level.id)).size).toBe(levels.length)
  expect(programs).toHaveLength(levels.length)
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
