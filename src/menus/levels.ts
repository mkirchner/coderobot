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

export const chapters = [
  'Erste Schritte', 'Orientierung', 'Umwege', 'Muster',
  'Rückwege', 'Höhenwege', 'Runden', 'Finale',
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
]
