import { useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react'
import type { Slot, Tile } from './edit'

type Point = { x: number; y: number }
type Press = Point & { tile: Tile; id: number }
export type Drag = Point & { tile: Tile; target?: Slot }

export function readSlot(button: HTMLElement | null): Slot | undefined {
  const value = button?.dataset.slot
  if (value) {
    const [group, index] = value.split(':').map(Number)
    return {group, index}
  }
}

function hitTest(list: HTMLElement | null, point: Point) {
  const button = document.elementFromPoint(point.x, point.y)?.closest<HTMLElement>('[data-slot]')
  if (button && list?.contains(button)) return readSlot(button)
}

// Capture belongs to the source button until release, even over the world.
// Hit testing is separate so a stationary pointer works while auto-scrolling.
export function useDrag(
  list: RefObject<HTMLElement | null>,
  begin: () => void,
  finish: (tile: Tile, target?: Slot) => void,
) {
  const [drag, setDrag] = useState<Drag>()
  const press = useRef<Press | null>(null)
  const moved = useRef(false)

  useEffect(() => {
    if (!drag || !list.current) return
    const node = list.current
    const bounds = node.getBoundingClientRect()
    const margin = Math.min(42, bounds.height / 4)
    if (drag.x < bounds.left || drag.x > bounds.right || drag.y < bounds.top - margin || drag.y > bounds.bottom + margin) return
    const topEdge = Math.min(0, drag.y - bounds.top - margin)
    const bottomEdge = Math.max(0, drag.y - bounds.bottom + margin)
    const speed = Math.max(-1, Math.min(1, (topEdge + bottomEdge) / margin))
    if (speed === 0) return
    let frame = 0, last = performance.now()
    function scroll(now: number) {
      const top = node.scrollTop
      node.scrollTop += Math.sign(speed) * Math.max(1, Math.min(now - last, 32) * Math.abs(speed) * 0.6)
      last = now
      if (node.scrollTop === top) return
      setDrag(current => current && { ...current, target: hitTest(node, current) })
      frame = requestAnimationFrame(scroll)
    }
    frame = requestAnimationFrame(scroll)
    return () => cancelAnimationFrame(frame)
  }, [drag?.x, drag?.y, list])

  function cancel() {
    press.current = null
    setDrag(undefined)
  }

  useEffect(() => {
    window.addEventListener('blur', cancel)
    return () => window.removeEventListener('blur', cancel)
  }, [])

  function handlers(tile: Tile | undefined, tap: () => void) {
    return {
      onPointerDown(e: PointerEvent<HTMLButtonElement>) {
        if (!e.isPrimary || e.button !== 0 || press.current) return
        moved.current = false
        if (!tile) return
        press.current = { tile, x: e.clientX, y: e.clientY, id: e.pointerId }
        e.currentTarget.setPointerCapture(e.pointerId)
      },
      onPointerMove(e: PointerEvent<HTMLButtonElement>) {
        const start = press.current
        if (!start || e.pointerId !== start.id) return
        const point = {x: e.clientX, y: e.clientY}
        if (!moved.current) {
          if (Math.hypot(point.x - start.x, point.y - start.y) < 6) return
          moved.current = true
          begin()
        }
        setDrag({ tile: start.tile, ...point, target: hitTest(list.current, point) })
      },
      onPointerUp(e: PointerEvent<HTMLButtonElement>) {
        const start = press.current
        if (!start || e.pointerId !== start.id) return
        cancel()
        if (moved.current) finish(start.tile, hitTest(list.current, { x: e.clientX, y: e.clientY }))
      },
      onLostPointerCapture(e: PointerEvent<HTMLButtonElement>) {
        if (press.current?.id === e.pointerId) cancel()
      },
      onClick(e: { detail: number }) {
        if (!moved.current || e.detail === 0) tap()
        moved.current = false
      },
    }
  }

  return { drag, handlers, cancel }
}
