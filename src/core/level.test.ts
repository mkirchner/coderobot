import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { levelFingerprint, parseLevel, validateLevel } from './index'

const text = readFileSync('public/levels/treppenlicht.json', 'utf8')
const level = parseLevel(text)

describe('Leveldateien', () => {
  it('D01 – Dateien ohne Titel und ältere Dateien mit Titel sind gültig', () => {
    expect(level).not.toHaveProperty('title')
    expect(validateLevel(level)).toEqual([])
    const title = '„{ Stern }“ "grid": und \\'
    expect(parseLevel(JSON.stringify({ ...level, title: '  ' + title + '  ' }))).toEqual({ ...level, title })
    expect(parseLevel(JSON.stringify({ ...level, title: '  ' + '⭐'.repeat(80) }))).toHaveProperty('title', '⭐'.repeat(80))
  })

  it('D01 – die Größe zählt UTF-8-Bytes und schließt genau 64 KiB ein', () => {
    const exact = JSON.stringify({ ...level, title: 'Treppenlicht' }).padEnd(65536)
    expect(parseLevel(exact)).toEqual({ ...level, title: 'Treppenlicht' })
    expect(() => parseLevel(exact.replace('Treppenlicht', 'Tréppenlicht'))).toThrow('64 KiB')
  })

  it.each([
    { version: 2 }, { id: 'Nicht-klein' }, { id: 'x'.repeat(65) }, { title: '   ' },
    { title: 'x'.repeat(81) }, { mainSlots: 0 }, { mainSlots: 25 }, { mainSlots: 1.5 },
    { functionSlots: [0] }, { functionSlots: [9] }, { functionSlots: [1, 1, 1, 1] },
    { grid: [] }, { grid: ['>G', '.'], heights: [[0, 0], [0]] },
    { grid: ['>G?'], heights: [[0, 0, 0]] }, { grid: ['>G' + '.'.repeat(15)] },
    { grid: ['>G', ...Array(16).fill('..')] },
    { heights: [] }, { heights: [[0, 0]] }, { heights: [[0, 8]] },
    { grid: ['>G'], heights: [[0, 0.5]] }, { grid: ['>G'], heights: [[-1, 0]] },
    { challengeBudget: 0 }, { challengeBudget: 17 }, { challengeBudget: null },
    { uniqueness: 'some' }, { functionSlots: [] }, { requireFunction: 1 },
    { camera: 90 },
  ])('D02–D06 – ungültige Angaben ablehnen (%j)', patch => {
    expect(validateLevel({ ...level, ...patch }).length).toBeGreaterThan(0)
  })

  it.each(['..', '>^G', '>GG', '>..', '..G', '>' + '*'.repeat(13) + 'G'])('S01 – Belegung von %s', cells => {
    expect(validateLevel({ ...level, grid: [cells], heights: [Array(cells.length).fill(0)] })).toHaveLength(cells === '..' ? 2 : 1)
  })

  it('D05 – ungültige JSON-Dateien sowie doppelte und fehlende Felder erklären', () => {
    expect(() => parseLevel('{')).toThrow('JSON')
    expect(() => parseLevel('[]')).toThrow('JSON-Objekt')
    expect(() => parseLevel('{}')).toThrow('fehlt')
    expect(() => parseLevel('{"version":1,"version":2}')).toThrow('Doppelter Schlüssel')
    expect(() => parseLevel('{"id":"a","\\u0069d":"b"}')).toThrow('Doppelter Schlüssel')
    expect(() => parseLevel('[{"x":1},{"x":2}]')).toThrow('JSON-Objekt')
  })

  it('T05 – der Fingerabdruck übersteht Umbenennungen und reagiert auf Höhen und Grenzen', () => {
    const original = levelFingerprint(level)
    expect(levelFingerprint({ ...level, title: 'Neuer Name' })).toBe(original)
    expect(levelFingerprint({ ...level, mainSlots: 11 })).not.toBe(original)
    expect(levelFingerprint({ ...level, heights: [...level.heights].reverse() })).not.toBe(original)
  })
})
