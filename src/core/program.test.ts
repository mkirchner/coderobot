import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  cost, executeStep, expand, initialState, parseLevel, run, step, validateProgram,
  type Basic, type Command, type Level, type Program, type RobotState,
} from './index'

const stairs = parseLevel(readFileSync('public/levels/treppenlicht.json', 'utf8'))
const solution = program('AAA', 'LSRF')

function program(main: string, ...functions: string[]): Program {
  return { main: [...main] as Command[], functions: functions.map(fn => [...fn] as Basic[]) }
}

function row(cells: string, heights = [...cells].map(() => 0)): Level {
  return {
    ...stairs, grid: [cells], heights: [heights],
    challengeBudget: null, uniqueness: 'none', requireFunction: false,
  }
}

describe('Treppenlicht', () => {
  it('A09 – sieben Plätze, zwölf Schritte, alle Zwischenstände reproduzierbar', () => {
    const commands = expand(solution)
    expect(cost(solution)).toBe(7)
    expect(commands).toHaveLength(12)
    expect(commands.map(c => c.command).join('')).toBe('LSRF'.repeat(3))
    const states = [initialState(stairs)]
    for (const [i, command] of commands.entries()) {
      expect(command.mainIndex).toBe(Math.floor(i / 4))
      expect(command.slotIndex).toBe(i % 4)
      const result = executeStep(stairs, states[i]!, commands, i)
      expect(result.error).toBeUndefined()
      expect(result.event).toBe(['turn', 'jump', 'turn', 'walk'][i % 4])
      expect(result.won).toBe(i === 11)
      states.push(result.state)
    }
    expect(states.filter((_, i) => i % 4 === 0)).toEqual([
      { x: 5, y: 1, z: 0, dir: 'W', collected: [] },
      { x: 4, y: 2, z: 1, dir: 'W', collected: [] },
      { x: 3, y: 3, z: 2, dir: 'W', collected: [21] },
      { x: 2, y: 4, z: 3, dir: 'W', collected: [21, 27] },
    ])
    for (const [i, state] of states.entries()) {
      const replay = commands.slice(0, i).reduce((s, c) => step(stairs, s, c.command).state, initialState(stairs))
      expect(replay).toEqual(state)
    }
    // Nach Schritt fünf pausieren, einen Schritt ausführen und dann fortsetzen.
    const paused = states[5]!
    const sixth = executeStep(stairs, paused, commands, 5)
    expect(sixth.state).toEqual(states[6])
    let resumed = sixth
    for (let i = 6; i < commands.length; i++) resumed = executeStep(stairs, resumed.state, commands, i)
    expect(resumed).toEqual(run(stairs, solution))
    expect(initialState(stairs)).toEqual(states[0])
    expect(run(stairs, program('LSRF'.repeat(3)))).toEqual(resumed)
  })

  it('A28 – die Markierung kehrt zum nächsten Hauptregister zurück', () => {
    const commands = expand(program('AF', 'LS'))
    expect(commands).toEqual([
      { command: 'L', mainIndex: 0, functionIndex: 0, slotIndex: 0 },
      { command: 'S', mainIndex: 0, functionIndex: 0, slotIndex: 1 },
      { command: 'F', mainIndex: 1 },
    ])
    expect(run(stairs, program('AF', 'LS')).state).toMatchObject({ x: 5, y: 2, z: 1, dir: 'S' })
  })
})

describe('Bewegen und Sammeln', () => {
  it('A06 – das Portal bleibt bis zum letzten Kristall passierbar', () => {
    const level = row('>G*')
    expect(run(level, program('F')).error).toBe('Sammle erst alle Kristalle.')
    expect(run(level, program('FFUF')).won).toBe(true)
    expect(run(level, program('FFLLF')).won).toBe(true)
  })

  it('A07 – das aktive Portal beendet auch eine laufende Funktion sofort', () => {
    const level = row('>G')
    const expected = { won: true, event: 'walk', state: { x: 1, y: 0, z: 0, dir: 'E', collected: [] } }
    expect(run(level, program('FL'))).toEqual(expected)
    expect(run(level, program('AR', 'FS'))).toEqual(expected)
    expect(executeStep(level, initialState(level), expand(program('FL')), 0)).toEqual(expected)
  })

  it('A15 – oben sammeln und ins Portal fallen', () => {
    expect(run(row('>.*G', [0, 1, 2, 1]), program('SSF'))).toEqual({
      won: true, event: 'fall', state: { x: 3, y: 0, z: 1, dir: 'E', collected: [2] },
    })
  })

  it('A20 – eine Stufe hinauf braucht einen Sprung', () => {
    const level = row('>G', [0, 1])
    expect(run(level, program('F')).error).toContain('Sprung')
    expect(run(level, program('S')).won).toBe(true)
  })

  it('A21 – über sieben Stufen fallen und beim Landen sammeln', () => {
    const level = row('>*G', [7, 0, 0])
    const first = step(level, initialState(level), 'F')
    expect(first).toMatchObject({ event: 'fall', pickedUp: 1 })
    expect(first.state).toMatchObject({ z: 0, collected: [1] })
    expect(run(level, program('FF')).won).toBe(true)
  })

  it.each([0, 1])('A22 – auf Höhe %i genügt Vor', height => {
    const level = row('>G', [1, height])
    const invalid = run(level, program('S'))
    expect(invalid.error).toContain('Vor')
    expect(invalid.state).toEqual(initialState(level))
    expect(run(level, program('F')).won).toBe(true)
  })

  it.each([
    [row('>#G', [0, 0, 1]), 'Wand'],
    [row('<G'), 'Karte'],
    [row('>G', [0, 2]), 'hoch'],
  ] as const)('A16/A23 – Hindernisse stoppen vor der Bewegung (%s)', (level, hint) => {
    for (const cmd of ['F', 'S'] as const) {
      const state = initialState(level)
      const result = step(level, state, cmd)
      expect(result.event).toBe('blocked')
      expect(result.error).toContain(hint)
      expect(result.state).toEqual(state)
    }
  })

  it('beim Wiederbesuch des Starts und des Kristalls wird nur einmal gesammelt', () => {
    const result = run(row('>*G'), program('FUFUFF'))
    expect(result.won).toBe(true)
    expect(result.state.collected).toEqual([1])
  })

  it('A46 – Wende aus allen vier Richtungen', () => {
    const level = row('>G', [7, 0])
    const opposites = { N: 'S', S: 'N', E: 'W', W: 'E' }
    for (const dir of ['N', 'E', 'S', 'W'] as const) {
      const start: RobotState = { ...initialState(level), dir, collected: [2] }
      const turned = step(level, start, 'U').state
      expect(turned).toEqual({ ...start, dir: opposites[dir] })
      expect(step(level, turned, 'U').state).toEqual(start)
    }
  })
})

describe('Programmprüfung', () => {
  it('A47 – Wende und Vor passen als Aufruf in ein Hauptregister', () => {
    const level = { ...row('<G'), mainSlots: 1, functionSlots: [2] }
    const p = program('A', 'UF')
    expect(cost(p)).toBe(3)
    expect(run(level, p).won).toBe(true)
    expect(run(level, program('UF')).error).toContain('zu lang')
  })

  it('unterscheidet leere, fehlende, unbenutzte und verschachtelte Aufrufe', () => {
    for (const p of [program(''), program('A', ''), program('B'), program('F', 'U'), program('A', 'A')]) {
      expect(validateProgram(stairs, p).length).toBeGreaterThan(0)
      expect(run(stairs, p).state).toEqual(initialState(stairs))
    }
    expect(validateProgram(stairs, program('F', ''))).toEqual([])
  })

  it('prüft Registergrenzen je Funktion und berücksichtigt das Budget nur auf explizite Anfrage', () => {
    const level = { ...stairs, functionSlots: [3, 5] }
    expect(validateProgram(level, program('AAA', 'LSRF'))).toHaveLength(1)
    expect(validateProgram(level, program('BBB', '', 'LSRF'))).toEqual([])
    expect(validateProgram(stairs, program('LSRF'.repeat(3)))).toEqual([])
    expect(validateProgram(stairs, program('LSRF'.repeat(3)), true)).toHaveLength(1)
    expect(run(stairs, solution, true).won).toBe(true)
  })
})
