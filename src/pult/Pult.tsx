import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { BASICS, CALLS, validateProgram, type ExpandedCommand, type Level, type Program } from '../core'
import { controlKey, Frame, Key, Well } from './Artwork'
import { FunctionPicker } from './FunctionPicker'
import { Glyph, names } from './Glyph'
import { at, complete, groupName, planEdit, removeTile, rowsOf, selectSlot, type Edit, type Slot, type Source } from './edit'
import './pult.css'

type Props = {
  level: Level
  program: Program
  onChange: (program: Program) => void
  active?: ExpandedCommand
  running: boolean
  error?: boolean
  challenge?: boolean
  onStart: () => void
  onStep: () => void
  onStop: () => void
  onReset: () => void
}

type Snapshot = { program: Program; cursor: Slot }
type Tip = { text: string; rect: DOMRect }
const slotId = ({group,index}: Slot) => `${group}:${index}`

function navigate(e: KeyboardEvent, panel: HTMLElement) {
  const button = e.target as HTMLButtonElement
  if (!button.dataset.row || !e.key.startsWith('Arrow')) return
  const buttons = Array.from(panel.querySelectorAll<HTMLButtonElement>('[data-row]'))
  const row = Number(button.dataset.row)
  const column = buttons.filter(b => Number(b.dataset.row) === row).indexOf(button)
  const dy = Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp')
  const dx = Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft')
  const target = buttons.filter(b => Number(b.dataset.row) === row + dy)
  const next = target[Math.min(target.length - 1, column + dx)]
  e.preventDefault()
  next?.focus({ preventScroll: true })
}

export default function Pult({ level, program, onChange, active, running, error,
  challenge, onStart, onStep, onStop, onReset }: Props) {
  const panel = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [unit, setUnit] = useState(1)
  const [cursor, setCursor] = useState<Slot>(() => ({group:0,index:program.main.length}))
  const [pending, setPending] = useState<Edit>()
  const callButton = useRef<HTMLButtonElement>(null)
  const [tip, setTip] = useState<Tip>()
  const [notice, setNotice] = useState('')
  const [history, setHistory] = useState<{past: Snapshot[]; future: Snapshot[]}>({past:[],future:[]})
  const { past, future } = history
  const rows = rowsOf(program)
  const limits = [level.mainSlots, ...level.functionSlots]
  const sources: Source[] = level.functionSlots.length ? [...BASICS,'call'] : [...BASICS]
  const full = cursor.index === limits[cursor.group]
  const deleteIndex = Math.min(cursor.index,rows[cursor.group].length-1)
  const invalid = validateProgram(level,program,challenge)[0]
  const scale = Math.round(3*unit)
  const buttonFor = (slot: Slot) => list.current?.querySelector<HTMLButtonElement>(`[data-slot="${slotId(slot)}"]`)

  useLayoutEffect(() => {
    const node = panel.current!
    // Keep an entire row reachable even when a short landscape viewport
    // leaves less room than the normal, width-based scaling assumes.
    const resize = () => setUnit(Math.min(node.clientWidth/530, Math.max(2/3, node.clientHeight/435)))
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 3500)
    return () => clearTimeout(timer)
  }, [notice])

  function show(button: HTMLElement | null | undefined, focus = false) {
    if (!button || !list.current) return
    const pane = list.current.getBoundingClientRect()
    const box = button.getBoundingClientRect()
    if (box.top < pane.top + 6) list.current.scrollTop += box.top - pane.top - 6
    if (box.bottom > pane.bottom - 6) list.current.scrollTop += box.bottom - pane.bottom + 6
    if (focus) button.focus({preventScroll:true})
  }

  useLayoutEffect(() => {
    if (!active) return
    const slot = active.functionIndex === undefined ? {group:0,index:active.mainIndex}
      : {group:active.functionIndex+1,index:active.slotIndex!}
    show(buttonFor(slot))
  }, [active, unit])

  useLayoutEffect(() => {
    if (!active) show(buttonFor(full ? {...cursor,index:cursor.index-1} : cursor))
  }, [cursor, active, unit])

  function dismiss() {
    setTip(undefined)
    setNotice('')
  }

  function commit(value: Program, next: Slot) {
    dismiss()
    setCursor(next)
    if (JSON.stringify(value) === JSON.stringify(program)) return
    setHistory({past:[...past.slice(-99),{program,cursor}], future:[]})
    onChange(value)
  }

  function travel(forward: boolean) {
    const next = forward ? future[0] : past.at(-1)
    if (!next) return
    dismiss()
    const current = {program,cursor}
    setHistory(forward ? {past:[...past,current],future:future.slice(1)}
      : {past:past.slice(0,-1),future:[current,...future]})
    setCursor(next.cursor)
    onChange(next.program)
  }

  function write(edit: Edit, choice?: (typeof CALLS)[number]) {
    const {group,index} = edit.slot
    commit(complete(edit,choice), {group,index:index+1})
  }

  function enter(source: Source, insert: boolean) {
    if (running || pending) return
    dismiss()
    const edit = planEdit(program,limits,cursor,source,insert)
    if (typeof edit === 'string') return setNotice(edit)
    if (source === 'call') {
      show(buttonFor(cursor))
      setPending(edit)
    } else write(edit)
  }

  function select(slot: Slot, move: boolean) {
    if (running || pending) return
    dismiss()
    const target = selectSlot(program,slot)
    show(buttonFor(target))
    if (!move) return setCursor(target)
    const edit = planEdit(program,limits,target,cursor)
    if (typeof edit === 'string') return setNotice(edit)
    commit(complete(edit), edit.slot)
  }

  function remove(index: number) {
    const slot = {group:cursor.group,index}
    commit(removeTile(program,slot),slot)
  }

  useEffect(() => {
    function shortcuts(e: globalThis.KeyboardEvent) {
      if (pending || document.querySelector('dialog[open], [aria-modal="true"]') ||
        (e.target as HTMLElement)?.closest?.('input,textarea,[contenteditable]')) return
      if (e.key === 'Escape' && (tip || notice)) {
        dismiss()
      } else if (!running && (e.ctrlKey || e.metaKey) && ['z','y'].includes(e.key.toLowerCase())) {
        travel(e.shiftKey || e.key.toLowerCase() === 'y')
      } else if (!running && (e.key === 'Delete' || e.key === 'Backspace')) {
        const index = e.key === 'Backspace' ? cursor.index-1 : deleteIndex
        if (index < 0) return
        remove(index)
      } else return
      e.preventDefault()
      e.stopPropagation()
    }
    document.addEventListener('keydown',shortcuts,true)
    return () => document.removeEventListener('keydown',shortcuts,true)
  })

  const enabled = rows.some(row => row.length)
  const edits = [
    {code:'undo', blocked:!past.length, action:() => travel(false)},
    {code:'redo', blocked:!future.length, action:() => travel(true)},
    {code:'remove', blocked:deleteIndex < 0, action:() => remove(deleteIndex)},
    {code:'clear', blocked:!enabled, action:() => commit({main:[],functions:level.functionSlots.map(() => [])},{group:0,index:0})},
  ] as const
  const controls = [
    {code:'play', color:'green', blocked:running || !!invalid, action:onStart},
    {code:'step', color:'blue', blocked:running || !!invalid, action:onStep},
    {code:'stop', color:'red', blocked:!running, action:onStop},
    {code:'reset', color:'cream', blocked:false, action:onReset},
  ] as const
  const anchor = pending && buttonFor(pending.slot)

  function tooltip(button: HTMLElement) {
    const text = button.dataset.tip
    if (text && !pending) setTip({text, rect:button.getBoundingClientRect()})
  }

  let rowNumber = 1
  return <div ref={panel} className="pult" role="group" aria-label="Programmierpult"
    style={{'--pu':unit+'px'} as CSSProperties}
    onKeyDown={e => navigate(e,panel.current!)}
    onPointerOver={e => {
      const button = (e.target as HTMLElement).closest('button')
      if (button && e.pointerType === 'mouse') tooltip(button)
    }}
    onPointerOut={() => setTip(undefined)}
    onFocus={e => {
      if (e.target.matches(':focus-visible')) {
        if (e.target.dataset.slot) show(e.target)
        tooltip(e.target)
      }
    }}
    onBlur={() => setTip(undefined)}>
    <div role="group" aria-label="Befehle" className="p-rail p-sources">
      {sources.map(code => <button key={code} type="button" className="p-key" data-row="0"
        aria-label={names[code]} data-tip={names[code]} aria-disabled={running}
        ref={code === 'call' ? callButton : undefined}
        onClick={e => enter(code,e.shiftKey)}>
        <Key code={code} wide={sources.length === 5} scale={scale}/>
      </button>)}
    </div>

    <div ref={list} className="p-list" role="group" aria-label="Register" tabIndex={0}
      onScroll={() => setTip(undefined)}>
      {limits.map((limit, group) => {
        const firstRow = rowNumber
        const lines = Math.ceil(limit/4)
        rowNumber += lines
        const height = (group ? 144 : 138) + (lines-1)*94
        const row = rows[group] ?? []
        const mismatch = group > 0 && !!row.length !== program.main.includes(CALLS[group-1])
        return <div key={group} role="group" aria-label={groupName(group)} className="p-group"
          style={{height:height*unit}}>
          <Frame height={height} fn={!!group}/>
          {group ? <span className="p-index" data-warning={mismatch}>
            <Glyph code={CALLS[group-1]} scale={Math.round(2*unit)}/>
          </span> : (enabled || past.length > 0 || future.length > 0) ?
            <div className="p-edits" role="group" aria-label="Bearbeiten">
              {edits.map(({code,blocked,action}) =>
                <button key={code} type="button" aria-label={names[code]} data-tip={names[code]}
                  aria-disabled={running || blocked} onClick={() => !running && !blocked && action()}>
                  <Glyph code={code} scale={2}/>
                </button>)}
            </div> : null}
          <span className="p-counter" aria-live="polite" data-full={!running && cursor.group === group && full}>{row.length} / {limit}</span>
          {Array.from({length:limit},(_,index) => {
            const slot = {group,index}
            const code = row[index]
            const number = String(index+1).padStart(2,'0')
            const current = group === 0 ? active?.mainIndex === index
              : active?.functionIndex === group-1 && active.slotIndex === index
            const missing = group === 0 && CALLS.some((call,i) => call === code && !rows[i+1]?.length)
            const mark = !running && at(cursor,slot)
            return <button key={index} type="button" className="p-tile" data-slot={slotId(slot)}
              data-row={firstRow+Math.floor(index/4)} data-filled={!!code} data-tip={code && names[code]}
              data-cursor={mark} data-warning={missing}
              aria-label={`${groupName(group)} ${number}, ${code ? names[code] : 'leer'}`}
              aria-pressed={mark} aria-disabled={running}
              aria-current={current ? 'step' : undefined} data-error={current && error}
              onClick={e => select(slot,e.shiftKey)}>
              <Well code={code} scale={scale} cursor={mark}/>
              {!code && <span>{number}</span>}
            </button>
          })}
        </div>
      })}
    </div>

    <div role="group" aria-label="Steuerung" className="p-rail p-dock">
      {controls.map(({code,color,blocked,action}) => {
        const reason = (code === 'play' || code === 'step') && invalid
        return <button key={code} type="button" {...controlKey(color)} data-row={rowNumber}
          aria-label={names[code]} aria-disabled={blocked} data-tip={names[code]}
          onClick={() => {
            dismiss()
            if (reason) setNotice(reason)
            if (!blocked) action()
          }}>
          <Glyph code={code} scale={Math.round((code === 'step' || code === 'play' ? 4 : 3)*unit)}/>
        </button>
      })}
    </div>
    <div className="p-notice" role="status">{notice}</div>
    {tip && !notice && !pending && createPortal(
      <div className="p-tip" role="tooltip" style={{
        left:Math.max(102,Math.min(window.innerWidth-102,tip.rect.left+tip.rect.width/2)),
        ...(tip.rect.top > 62 ? {bottom:window.innerHeight-tip.rect.top+9} : {top:tip.rect.bottom+10}),
      }}>{tip.text}</div>,document.body)}
    {pending && anchor && <FunctionPicker anchor={anchor} count={level.functionSlots.length} unit={unit}
      choose={code => {
        setPending(undefined)
        if (code) {
          write(pending,code)
          callButton.current?.focus({preventScroll:true})
        } else show(anchor,true)
      }}/>}
  </div>
}
