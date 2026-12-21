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
]

test('Vier Kapitel mit je vier direkt spielbaren Aufgaben', () => {
  expect(levels).toHaveLength(4 * chapters.length)
  expect(new Set(levels.map(level => level.id)).size).toBe(levels.length)
  expect(programs).toHaveLength(levels.length)
})

levels.forEach((level, index) => {
  test(level.title, () => {
    expect(validateLevel(level)).toEqual([])
    expect(run(level, programs[index]!)).toMatchObject({ won: true })
  })
})

test('Treppenlicht stimmt mit der Beispielkarte überein', () => {
  const sample = JSON.parse(readFileSync('public/levels/treppenlicht.json', 'utf8'))
  expect(levels[15]).toEqual({ ...sample, challengeBudget: null, uniqueness: 'none', requireFunction: false })
})
