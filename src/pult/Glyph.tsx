import type { Command } from '../core'

// Original raster glyphs from the Pult design, including the joined arrowheads.
const brace = ['....###','...####','...##..','...##..','...##..','..###..','####...','####...','..###..','...##..','...##..','...##..','...####','....###']
const one = ['..##.','.###.','####.','..##.','..##.','..##.','..##.','..##.','#####']
const two = ['.###.','#####','...##','...##','..##.','.##..','##...','#####','#####']
const three = ['####.','#####','...##','..##.','..###','...##','...##','#####','####.']
const reverse = (row: string) => [...row].reverse().join('')
const call = (digit?: string[]) => brace.map((edge, y) =>
  edge + (digit ? '.' + (digit[y - 2] ?? '.....') + '.' : '..') + reverse(edge))
const left = ['.....#.......','....##.......','...###.......','..#########..','.###########.','#############','.#####....###','..####....###','...###....###','....##....###','.....#....###','..........###']
const undo = ['...#........','..##........','.########...','##########..','.###....###.','..##.....##.','...#.....##.','.........##.','........##..','.....####...']
const pixels = {
  F: ['.....#.....','....###....','...#####...','..#######..','.#########.','###########','....###....','....###....','....###....','....###....','....###....','....###....'],
  S: ['..........##','....###..###','...##..#####','..##....####','..##..##..##','.##.........','.##.....####','.#......####','##......####','##......####','##......####'],
  L: left,
  R: left.map(reverse),
  U: ['...#######.....','..#########....','.###########...','####.....####..','###.......###..','###.......###..','###.......###..','###.......###..','###....########','###.....######.','###......####..','###.......##...'],
  call: call(), A: call(one), B: call(two), C: call(three),
  play: ['##.......','####.....','######...','########.','#########','########.','######...','####.....','##.......'],
  step: ['##.........##','####.......##','######.....##','########...##','##########.##','########...##','######.....##','####.......##','##.........##'],
  stop: Array<string>(11).fill('###########'),
  reset: ['.......#####...','.....########..','....###.....##.','.#.###.......##','.####........##','.###.........##','.######......##','.######......##','.............##','...##.......###','....##.....###.','.....########..','.......####....'],
  undo, redo: undo.map(reverse),
  remove: ['...##########','..##........#','.##..##..##.#','##....####..#','#......##...#','##....####..#','.##..##..##.#','..##........#','...##########'],
  clear: ['...####...','##########','##########','..........','.########.','.##.##.##.','.##.##.##.','.##.##.##.','.##.##.##.','.########.','..######..'],
}

export type GlyphCode = keyof typeof pixels
export const names: Record<GlyphCode, string> = {
  F: 'Vor', S: 'Sprung', L: 'Links', R: 'Rechts', U: 'Wende um 180°',
  call: 'Funktion aufrufen', A: 'Funktion 1 aufrufen', B: 'Funktion 2 aufrufen', C: 'Funktion 3 aufrufen',
  play: 'Start', step: 'Schritt', stop: 'Stop', reset: 'Reset',
  undo: 'Rückgängig', redo: 'Wiederholen', remove: 'Kachel löschen', clear: 'Alles löschen',
} satisfies Record<Command, string> & Record<GlyphCode, string>

// One path per glyph, independent of resolution. Never filter the pixels.
const paths = new Map(Object.entries(pixels).map(([code, rows]) => [
  code, rows.map((row, y) => Array.from(row.matchAll(/#+/g), run =>
    `M${run.index} ${y}h${run[0].length}v1h-${run[0].length}z`).join('')).join(''),
]))

export function Glyph({ code, scale = 3 }: { code: GlyphCode; scale?: number }) {
  const rows = pixels[code]
  const width = rows[0]!.length
  return <svg aria-hidden="true" focusable="false" width={width * scale} height={rows.length * scale}
    viewBox={`0 0 ${width} ${rows.length}`} fill="currentColor" shapeRendering="crispEdges">
    <path d={paths.get(code)} />
  </svg>
}
