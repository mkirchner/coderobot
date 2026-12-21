import { useLayoutEffect, useRef } from 'react'
import { Stage, type WorldProps } from './stage'
import './world.css'

// Describe features in board order. The order of the links is puzzle information.
function mechanisms({ level, state }: WorldProps) {
  return (level.bridges ?? []).flatMap(({ deck, lever, raised }, i) => [
    { at: deck, text: ` Brücke auf (${deck.join(', ')}) ${(state.raised?.[i] ?? raised) ? 'oben' : 'unten'}.` },
    { at: lever, text: ` Hebel auf (${lever.join(', ')}).` },
  ]).sort((a, b) => a.at[1] - b.at[1] || a.at[0] - b.at[0]).map(item => item.text).join('')
}

export default function World(props: WorldProps) {
  const view = useRef<HTMLCanvasElement>(null)
  const guides = useRef<HTMLCanvasElement>(null)
  const compass = useRef<HTMLCanvasElement>(null)
  const stage = useRef<Stage | null>(null)
  const latest = useRef(props)
  useLayoutEffect(() => {
    latest.current = props
    stage.current?.update(props)
  })
  useLayoutEffect(() => {
    const current = new Stage(view.current!, guides.current!, compass.current, latest.current)
    stage.current = current
    return () => {
      current.dispose()
      stage.current = null
    }
  }, [props.preview])

  const { x, y, z, dir } = props.state
  const heading = { N: 'Norden', E: 'Osten', S: 'Süden', W: 'Westen' }[dir]
  return (
    <div className="island-world" data-preview={!!props.preview}>
      <canvas
        className="island-view"
        ref={view}
        role="img"
        style={{ cursor: props.preview ? 'default' : props.onCell ? 'crosshair' : 'grab' }}
        aria-label={`Spielfeld. ${props.world === 'santa' ? 'Robo-Santa' : 'Roboter'} auf (${x}, ${y}), Höhe ${z}. Blick nach ${heading}.${mechanisms(props)}`}
      />
      <canvas className="island-guides" ref={guides} aria-hidden="true" />
      {!props.preview && (
        <button
          type="button"
          className="island-compass"
          aria-label="Kompass – Startansicht"
          onClick={() => stage.current?.reset()}
        >
          <canvas ref={compass} width="33" height="33" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
