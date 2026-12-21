import { useLayoutEffect, useRef } from 'react'
import { CALLS } from '../core'
import { controlKey, PopupTip } from './Artwork'
import { Glyph } from './Glyph'

type Props = {
  anchor: HTMLButtonElement
  count: number
  unit: number
  choose: (choice?: (typeof CALLS)[number]) => void
}

export function FunctionPicker({ anchor, count, unit, choose }: Props) {
  const modal = useRef<HTMLDialogElement>(null)
  function finish(choice?: (typeof CALLS)[number]) {
    // Close first so the register and the command button can receive focus.
    modal.current?.close()
    choose(choice)
  }

  useLayoutEffect(() => {
    const node = modal.current!
    node.showModal()
    node.querySelector('button')!.focus({ preventScroll: true })
    return () => node.close()
  }, [])

  const bounds = anchor.getBoundingClientRect()
  const u = Math.min(unit, (window.innerWidth - 16) / (40 + 116 * count))
  const width = (40 + 116 * count) * u
  const height = 121 * u
  const center = bounds.left + bounds.width/2
  const above = bounds.bottom + height + 24 * u > window.innerHeight
  const left = Math.max(8, Math.min(window.innerWidth - width - 8, center - width/2))
  const top = above ? bounds.top - (height + 14*u) : bounds.bottom + 14*u

  return <dialog ref={modal} className="p-picker p-frame" aria-label="Funktion wählen"
    style={{ width, height, left, top, gap: 9*u }}
    onCancel={e => { e.preventDefault(); finish() }}
    onClick={e => {
      e.stopPropagation()
      if (e.target === e.currentTarget &&
        (e.clientX < left || e.clientX > left + width || e.clientY < top || e.clientY > top + height)) finish()
    }}
    onKeyDown={e => {
      e.stopPropagation()
      if (e.key === 'Escape') {
        e.preventDefault()
        finish()
      } else if (e.key === 'Tab' || e.key.startsWith('Arrow')) {
        e.preventDefault()
        const buttons = Array.from(e.currentTarget.querySelectorAll('button'))
        const index = buttons.indexOf(document.activeElement as HTMLButtonElement)
        const step = e.shiftKey || e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1
        buttons[(index + step + count) % count].focus()
      }
    }}>
    <PopupTip count={count} tip={(center-left)/u} above={above}/>
    {CALLS.slice(0,count).map((code, index) =>
      <button key={code} type="button" aria-label={`Funktion ${index+1}`}
        {...controlKey('cream', {width:107*u,height:76*u})} onClick={() => finish(code)}>
        <Glyph code={code} scale={Math.round(3*u)} />
      </button>)}
  </dialog>
}
