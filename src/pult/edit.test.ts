import { describe, expect, it } from 'vitest'
import type { Program } from '../core'
import { complete, planDrop, removeTile, type Drop, type Tile } from './edit'

describe('Pult', () => {
  const original: Program = { main: ['F','A','R'], functions: [['S','L'],['U']] }
  function preview(tile: Tile, group: number, index: number, replace = false) {
    return planDrop(original, [4,2,2], tile, { group, index }, replace)
  }

  it('lässt beim Einfügen keine Lücken und verschiebt belegte Plätze', () => {
    expect(complete(preview({code:'F'}, 2, 1) as Drop).functions[1]).toEqual(['U','F'])
    const drop = planDrop(original, [12,2,2], {code:'S'}, {group:0,index:11}) as Drop
    expect(drop.slot.index).toBe(3)
    expect(complete(preview({code:'U'}, 0, 1) as Drop).main).toEqual(['F','U','A','R'])
    expect(original.main).toEqual(['F','A','R'])
  })

  it('hält die Funktionswahl bis zur Bestätigung offen', () => {
    const drop = preview({code:'call'},0,1) as Drop
    expect(() => complete(drop)).toThrow()
    expect(complete(drop, 'B').main).toEqual(['F','B','A','R'])
    expect(complete(preview({code:'call'},0,1,true) as Drop, 'B').main).toEqual(['F','B','R'])
    expect(original.main).toEqual(['F','A','R'])
  })

  it('verbietet Aufrufe in Funktionen und zusätzliche Kacheln in vollen Reihen', () => {
    expect(preview({code:'call'},2,0)).toMatch(/Hauptprogramm/)
    expect(preview({code:'A',from:{group:0,index:1}},2,1)).toMatch(/Hauptprogramm/)
    expect(preview({code:'L'},1,0)).toMatch(/voll/)
    expect(complete(preview({code:'F'},1,0,true) as Drop).functions[0]).toEqual(['F','L'])
  })

  it('ordnet volle Reihen um und verschiebt zwischen Gruppen ohne Kopie', () => {
    const move: Tile = { code:'L', from:{group:1,index:1} }
    expect(complete(preview(move,1,0) as Drop).functions[0]).toEqual(['L','S'])
    expect(complete(preview(move,2,1) as Drop).functions).toEqual([['S'],['U','L']])
    expect(complete(preview({code:'A',from:{group:0,index:1}},0,0) as Drop).main).toEqual(['A','F','R'])
    expect(removeTile(original,{group:0,index:1}).main).toEqual(['F','R'])
    expect(original.functions[0]).toEqual(['S','L'])
  })
})
