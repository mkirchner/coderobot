import { describe, expect, it } from 'vitest'
import {
  bridgeAxis, initialState, levelFingerprint, parseLevel, ruleVersion, run, step, validateLevel,
  type Bridge, type Level,
} from './index'

const bridge: Bridge = { deck: [2, 0], lever: [1, 0], raised: true }
const level: Level = {
  version: 1, id: 'zugbruecke', grid: ['>...G'], heights: [[0, 0, 0, 0, 0]],
  bridges: [bridge], mainSlots: 8, functionSlots: [2],
  challengeBudget: null, uniqueness: 'none', requireFunction: false,
}

describe('D07 – Brücken und Hebel', () => {
  it('liest beide Achsen auch direkt am Kartenrand', () => {
    expect(parseLevel(JSON.stringify(level))).toEqual(level)
    expect(bridgeAxis(level.grid, bridge.deck)).toBe('x')
    const grid = ['v', '.', '.', 'G']
    const deck: [number, number] = [0, 2]
    expect(bridgeAxis(grid, deck)).toBe('y')
    expect(validateLevel({
      ...level, grid, heights: grid.map(() => [0]), bridges: [{ ...bridge, deck, lever: [0, 1] }],
    })).toEqual([])
  })

  it.each([
    null, {}, [null],
    [{ deck: [2, 0], lever: [1, 0] }], [{ ...bridge, raised: 1 }], [{ ...bridge, extra: true }],
    [{ ...bridge, deck: [2] }], [{ ...bridge, lever: [1, 0, 0] }],
    [{ ...bridge, lever: [-1, 0] }], [{ ...bridge, deck: [2.5, 0] }],
    [{ ...bridge, deck: [6, 0] }], [{ ...bridge, lever: [1, 1] }],
    [{ ...bridge, lever: [0, 0] }], [{ ...bridge, deck: [4, 0] }],
    [{ ...bridge, lever: bridge.deck }], [bridge, { ...bridge, deck: [3, 0], lever: bridge.deck }],
  ].map(bridges => ({ bridges })))('lehnt ungültige Zuordnungen ab (%j)', patch => {
    expect(() => parseLevel(JSON.stringify({ ...level, ...patch }))).toThrow()
  })

  it('erlaubt acht Paare, lehnt ein neuntes ab', () => {
    const grid = ['>.........G', '###########', '...........']
    const map = { ...level, grid, heights: grid.map(row => Array(row.length).fill(0)) }
    const bridges = Array.from({ length: 9 }, (_, i): Bridge => ({
      deck: [i + 1, 0], lever: [i, 2], raised: true,
    }))
    expect(validateLevel({ ...map, bridges: bridges.slice(0, 8) })).toEqual([])
    expect(validateLevel({ ...map, bridges })).toEqual([expect.stringContaining('acht')])
  })

  it.each([
    ['>..#G', '#####'], ['>..#G', '##.##'], ['>...G', '##.##'], ['>.*.G', '#####'], ['>#..G', '#####'],
  ])('A72 – verlangt freie Felder und zwei gegenüberliegende Zufahrten (%s / %s)', (top, bottom) => {
    const grid = [top, bottom]
    expect(validateLevel({ ...level, grid, heights: grid.map(() => [0, 0, 0, 0, 0]) })).not.toEqual([])
  })

  it('behält Regelfassung, Zustandsform und Fingerabdruck ohne Brücken bei', () => {
    const { bridges, ...legacy } = level
    for (const plain of [legacy, { ...legacy, bridges: [] }]) {
      expect(ruleVersion(plain)).toBe('0.12')
      expect(levelFingerprint(plain)).toBe('[1,[">...G"],[[0,0,0,0,0]],8,[2],null,"none",false]')
      const start = initialState(plain)
      expect(start).not.toHaveProperty('raised')
      expect(step(plain, start, 'F').state).not.toHaveProperty('raised')
    }
    expect(ruleVersion(level)).toBe('0.13')
    const original = levelFingerprint(level)
    expect(original).not.toBe(levelFingerprint(legacy))
    expect(levelFingerprint({ ...level, bridges: [{ raised: true, lever: [1, 0], deck: [2, 0] }] })).toBe(original)
    for (const change of [{ raised: false }, { deck: [3, 0] }, { lever: [3, 0] }] satisfies Partial<Bridge>[]) {
      expect(levelFingerprint({ ...level, bridges: [{ ...bridge, ...change }] })).not.toBe(original)
    }
  })
})

describe('S07 – Schalten und Überqueren', () => {
  const example = { ...level, grid: ['>..G'], heights: [[0, 0, 0, 0]] }

  it('A70 – der zweite Besuch sperrt die gerade geöffnete Brücke wieder', () => {
    expect(run(example, { main: ['F', 'F', 'F'], functions: [] }).won).toBe(true)
    for (const cmd of ['F', 'S'] as const) {
      expect(run(example, { main: ['F', 'U', 'F', 'U', 'F', cmd], functions: [] })).toMatchObject({
        event: 'blocked', state: { x: 1, raised: [true] }, error: 'Die Brücke ist oben. Betätige den Hebel.',
      })
    }
  })

  it.each([
    [[0, 1, 1, 1], 'S'], [[2, 0, 0, 0], 'F'],
  ] as const)('A71 – der Hebel reagiert auf die Landung (%j)', (heights, first) => {
    expect(run({ ...example, heights: [[...heights]] }, { main: [first, 'F', 'F'], functions: [] }).won).toBe(true)
  })

  it('sperrt beide Bewegungsbefehle vor der Höhenprüfung', () => {
    const closed: Level = { ...level, heights: [[0, 4, 0, 0, 0]], bridges: [{ ...bridge, deck: [1, 0], lever: [2, 0] }] }
    const start = initialState(closed)
    for (const cmd of ['F', 'S'] as const) {
      expect(step(closed, start, cmd)).toEqual({
        state: start, won: false, event: 'blocked', error: 'Die Brücke ist oben. Betätige den Hebel.',
      })
    }
  })

  it('schaltet bei jeder Ankunft, nie bei Fehlversuchen oder Drehungen', () => {
    const start = initialState(level)
    expect(step(level, start, 'S').state).toBe(start)
    const onLever = step(level, start, 'F').state
    expect(onLever.raised).toEqual([false])
    for (const cmd of ['L', 'R', 'U', 'S'] as const) {
      expect(step(level, onLever, cmd).state.raised).toEqual([false])
    }
    const back = step(level, step(level, onLever, 'U').state, 'F').state
    expect(back.raised).toEqual([false])
    expect(start.raised).toEqual([true])
    expect(initialState(level).raised).toEqual([true])
  })

  it('schaltet beim Sprung und Fall nur die verknüpfte Brücke, auch im Aufruf', () => {
    const pair: Level = {
      ...level, grid: ['>....G'], heights: [[0, 1, 0, 1, 0, 0]],
      bridges: [bridge, { deck: [3, 0], lever: [4, 0], raised: false }],
    }
    const jump = step(pair, initialState(pair), 'S')
    expect(jump).toMatchObject({ event: 'jump', state: { raised: [false, false] } })
    const across = step(pair, jump.state, 'F')
    expect(across).toMatchObject({ event: 'fall', state: { raised: [false, false] } })
    expect(step(pair, across.state, 'F').error).toContain('Sprung')
    expect(run(pair, { main: ['A', 'A', 'F'], functions: [['S', 'F']] }))
      .toMatchObject({ won: true, state: { raised: [false, true] } })
    expect(initialState(pair).raised).toEqual([true, false])
  })
})
