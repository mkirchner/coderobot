import { describe, expect, it } from 'vitest'
import type { Program } from '../core'
import { complete, planEdit, removeTile, selectSlot, type Edit, type Slot, type Source } from './edit'

describe('Pult', () => {
  const original: Program = { main: ['F','A','R'], functions: [['S','L'],['U']] }
  function edit(source: Source | Slot, group: number, index: number, insert = false) {
    return planEdit(original, [4,2,2], {group,index}, source, insert)
  }

  it('springt zum ersten freien Platz und ersetzt belegte Kacheln', () => {
    expect(selectSlot(original,{group:0,index:11})).toEqual({group:0,index:3})
    expect(complete(edit('F', 2, 1) as Edit).functions[1]).toEqual(['U','F'])
    expect(complete(edit('U', 0, 1) as Edit).main).toEqual(['F','U','R'])
    expect(original.main).toEqual(['F','A','R'])
  })

  it('übernimmt einen Aufruf erst nach der Funktionswahl', () => {
    const pending = edit('call',0,1) as Edit
    expect(() => complete(pending)).toThrow()
    expect(complete(pending, 'B').main).toEqual(['F','B','R'])
    expect(complete(edit('call',0,1,true) as Edit, 'B').main).toEqual(['F','B','A','R'])
    expect(original.main).toEqual(['F','A','R'])
  })

  it('sperrt Aufrufe in Funktionen und schützt das letzte Feld einer vollen Gruppe', () => {
    expect(edit('call',2,0)).toMatch(/Hauptprogramm/)
    expect(edit({group:0,index:1},2,1)).toMatch(/Hauptprogramm/)
    expect(edit('F',1,2)).toMatch(/voll/)
    expect(edit('F',1,0,true)).toMatch(/voll/)
    expect(complete(edit('F',1,1) as Edit).functions[0]).toEqual(['S','F'])
  })

  it('ordnet volle Reihen um und verschiebt zwischen Gruppen ohne Kopie', () => {
    const from = {group:1,index:1}
    expect(complete(edit(from,1,0) as Edit).functions[0]).toEqual(['L','S'])
    expect(complete(edit(from,2,1) as Edit).functions).toEqual([['S'],['U','L']])
    expect(complete(edit({group:0,index:1},0,0) as Edit).main).toEqual(['A','F','R'])
    expect(removeTile(original,{group:0,index:1}).main).toEqual(['F','R'])
    expect(original.functions[0]).toEqual(['S','L'])
  })
})
