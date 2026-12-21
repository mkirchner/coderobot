import type { Level } from '../core'

/** In der Skizze entspricht jede Ziffer genau einer Säule der Rasterzeile. */
function level(
  id: string, grid: string[], heights?: string[],
  mainSlots = 12, functionSlots: number[] = [],
): Level {
  return {
    version: 1, id, grid,
    heights: heights?.map(row => Array.from(row, Number)) ?? grid.map(row => Array(row.length).fill(0)),
    mainSlots, functionSlots, challengeBudget: null, uniqueness: 'none', requireFunction: false,
  }
}

export const chapters = ['Erste Schritte', 'Orientierung', 'Umwege', 'Muster']

export const levels: Level[] = [
  // Geradeaus, automatisch sammeln, dann einzeln links und rechts abbiegen.
  level('geradeaus', ['####', 'G..<', '####'], undefined, 6),
  level('funkeln', ['##v', '##.', '##*', '##.', '##G'], undefined, 6),
  level('links', ['#..<#', '#*###', '#G###'], undefined, 8),
  level('rechts', ['###v', '###*', 'G*..', '####'], undefined, 8),

  // Wenden, steigen, fallen und den Rückweg über eine Treppe finden.
  level('sueden', ['#^#', '#.#', '#*#', '#G#'], undefined, 8),
  level('sprung', ['####', 'G*.<', '####'], ['0000', '1100', '0000'], 8),
  level('landung', ['###<', '#*..', '#.##', '#G##'],
    ['0002', '0002', '0000', '0000']),
  level('steilkante', ['.*<G', '.##.', '...*'], ['0022', '1002', '1222']),

  // Ein inaktives Portal, zwei mögliche Reihenfolgen, ein Kreuz und eine Abkürzung.
  level('vorbei', ['####', '*G.<', '####']),
  level('zwillinge', ['#####', '*.<.*', '##G##']),
  level('kreuzung', ['##v##', '#*.*#', '##.##', '##G##'],
    ['00000', '01010', '00000', '00000']),
  level('bogen', ['G...<', '.#*##', '.*.##'], ['21000', '20100', '11100']),

  // Erst ausschreiben, dann eine Stufe zusammenfassen und versetzt aufrufen.
  level('stufen', ['###<', '##*.', '#G.#'], ['0000', '0011', '0220']),
  level('bergan', ['#######', 'G.*.*.<', '#######'],
    ['0000000', '3322110', '0000000'], 4, [4]),
  level('absatz', ['>###', '.*.#', '##*G'], ['0000', '1110', '0022'], 5, [4]),
  level('treppenlicht', ['##.###', '#....<', '####..', '##.*..', '##G*..'],
    ['000000', '000000', '000011', '000222', '003333'], 12, [4]),
]
