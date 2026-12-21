import type { Bridge, Level } from '../core'

/** In der Skizze entspricht jede Ziffer genau einer Säule der Rasterzeile. */
function level(
  id: string, grid: string[], heights?: string[],
  mainSlots = 12, functionSlots: number[] = [], bridges?: Bridge[],
): Level {
  return {
    version: 1, id, grid,
    heights: heights?.map(row => Array.from(row, Number)) ?? grid.map(row => Array(row.length).fill(0)),
    ...(bridges && { bridges }),
    mainSlots, functionSlots, challengeBudget: null, uniqueness: 'none', requireFunction: false,
  }
}

// Für den Code gilt AGPL-3.0-or-later, für die schutzfähige Levelgestaltung CC BY-NC-SA 4.0 (README.md, „Lizenzen“).
export const chapters = [
  'Erste Schritte', 'Orientierung', 'Umwege', 'Muster',
  'Rückwege', 'Höhenwege', 'Runden', 'Kombinationen',
  'Zugbrücken', 'Schaltwege',
]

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

  // Über das Portal hinaus, vor dem Abstieg wenden und mehrere Seitenarme ablaufen.
  level('hinter-dem-tor', ['##*#', '##.#', '<G.*'], ['0010', '0000', '0001'], 11, [3]),
  level('gabel', ['#*##', 'G..*', '##^#'], ['0100', '0023', '0020']),
  level('seitenarme', ['#*###', '>...G', '###*#'], ['01000', '00001', '00010'], 10, [4]),
  level('windrose', ['##*##', '##.##', '*.^.*', '##.##', '##G##'],
    ['00100', '00000', '10001', '00000', '00100'], 12, [4]),

  // Tiefe Kanten machen die Reihenfolge wichtig. Zurück geht es oft nur über Stufen.
  level('felsvorsprung', ['G.*', '##.', '*.^'], ['210', '000', '322']),
  level('mulde', ['#..*G', '#.#.#', '*..<#'], ['01123', '01000', '10010']),
  level('hochweg', ['*..G', '.#.#', '..*.', '###^'], ['1122', '0000', '0002', '0002']),
  level('pass', ['G###', '.##*', '.##.', '..*.', '###^'],
    ['3000', '2002', '1001', '1110', '0000'], 11, [3]),

  // Dieselbe Kurve dreht den Roboter bei jedem Aufruf in eine andere Richtung.
  level('rundkurs', ['*.*', '.#.', '<G*'], ['112', '000', '011'], 7, [3]),
  level('spirale', ['*...*', '.###.', '.G##.', '##>.*'],
    ['03322', '00002', '11001', '00011'], 11, [4]),
  level('schlangenweg', ['>.*', '##.', '*..', '.##', '..G'],
    ['011', '002', '110', '200', '011'], 10, [3]),
  level('acht', ['..*##', '.#.##', '*.<..', '##G#.', '##*.*'],
    ['23000', '20100', '11011', '00102', '00032'], 12, [4]),

  // Verzweigungen und Höhenwechsel unterbrechen vertraute Muster.
  level('ausleger', ['#*#*#', '>...G', '#*#*#'], ['01010', '00001', '01010'], 12, [4]),
  level('kamm', ['*..*', '.##.', '.*..', '##.G', '##^#'],
    ['1123', '1001', '1000', '0001', '0000'], 11, [4]),
  level('sternwarte', ['####*', '.*<G.', '*####'], ['00001', '01010', '10000'], 12, [4]),
  level('gipfelrunde', ['..*.', '.##.', '.##*', '*.Gv', '###*'],
    ['2230', '2000', '1001', '1100', '0001'], 10, [4]),

  // Auf dem Weg, im Seitenarm, per Sprung und zum zweiten Mal auf den Hebel.
  level('zugbruecke', ['######', 'G*...<', '######'], undefined, 6, [], [
    { deck: [2, 1], lever: [4, 1], raised: true },
  ]),
  level('abstecher', ['###.#', 'G.*.<', '#####'], undefined, 10, [], [
    { deck: [1, 1], lever: [3, 0], raised: true },
  ]),
  level('brueckensprung', ['#v#', '#.*', '#.#', '#.#', '#G#'],
    ['000', '001', '010', '020', '010'], 10, [], [
      { deck: [1, 3], lever: [1, 2], raised: true },
    ]),
  level('noch-einmal', ['##*##', 'G...<'], undefined, 12, [], [
    { deck: [1, 1], lever: [3, 1], raised: false },
  ]),

  // Welcher Hebel gehört zu welcher Brücke? Am Schluss schalten die Seitenarme über Kreuz.
  level('zwei-ufer', ['.###v', '....*', '.###.', 'G####'], undefined, 12, [3], [
    { deck: [2, 1], lever: [4, 2], raised: true },
    { deck: [0, 2], lever: [0, 0], raised: true },
  ]),
  level('hebelwahl', ['#G#', '#.#', '#*#', '#.#', '...', '#^#'],
    ['000', '000', '010', '010', '101', '000'], 10, [3], [
      { deck: [1, 3], lever: [2, 4], raised: true },
      { deck: [1, 1], lever: [0, 4], raised: false },
    ]),
  level('kehrschleife', ['*..v', '###.', 'G..*'], ['0110', '0001', '2221'], 12, [3], [
    { deck: [1, 0], lever: [3, 1], raised: true },
    { deck: [1, 2], lever: [2, 0], raised: false },
  ]),
  level('schaltkreuz', ['###.###', '*..<..*', '###.###', '###G###'], undefined, 10, [5], [
    { deck: [1, 1], lever: [4, 1], raised: true },
    { deck: [5, 1], lever: [2, 1], raised: true },
    { deck: [3, 2], lever: [3, 0], raised: true },
  ]),
]
