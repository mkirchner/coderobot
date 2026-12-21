import type { WorldProps } from '../world/stage'
import { controlKey } from '../pult/Artwork'
import { Diamond, Gift, itemLabel, Footprints, LevelGrid, NextArrow } from './Icons'
import PixelNumber from './PixelNumber'
import { Glyph } from '../pult/Glyph'
import { Modal } from './Dialog'
import robot from './robot.png'
import santa from './santa-head.png'
import heading from './geschafft.svg'
import './success.css'

interface SuccessProps {
  world: WorldProps['world']
  crystals: number
  steps: number
  onNext?: () => void
  onReplay: () => void
  onHome: () => void
  onClose: () => void
}

function Celebration({ world }: Pick<SuccessProps, 'world'>) {
  return <div className="victory-art" aria-hidden="true">
    <svg viewBox="0 0 120 34" shapeRendering="crispEdges">
      <defs>
        <path id="spark" d="M4 0h1v2h1v1h1v1h2v1H7v1H6v1H5v2H4V7H3V6H2V5H0V4h2V3h1V2h1Z"/>
      </defs>
      <g fill="#ffd45a">
        <use href="#spark" x="21" y="8"/>
        <use href="#spark" x="92" y="16"/>
        <path fill="#fffbe1" d="M25 11h1v3h-1zM24 12h3v1h-3zM96 19h1v3h-1zM95 20h3v1h-3z"/>
      </g>
      <path fill="#ff817f" d="M13 18h2v2h2v2h-2v-2h-2zM101 8h2v3h-2zM32 29h2v2h-2z"/>
      <path fill="#6fe2a1" d="M9 10h2v2H9zM83 11h2V9h2v2h-2v2h-2zM108 23h3v2h-3z"/>
      <path fill="#b699fb" d="M33 5h3v2h-3zM21 25h2v3h-2zM87 28h2v2h-2z"/>
      <g fill="#fff4d8">
        <use href="#spark" transform="translate(30 20) scale(.6)"/>
        <use href="#spark" transform="translate(89 4) scale(.6)"/>
        <use href="#spark" transform="translate(108 13) scale(.6)"/>
        <use href="#spark" transform="translate(5 23) scale(.6)"/>
      </g>
    </svg>
    <img alt="" src={world === 'santa' ? santa : robot} />
  </div>
}

export default function Success({ world, crystals, steps, onNext, onReplay, onHome, onClose }: SuccessProps) {
  return <Modal title="Geschafft!" className="victory" closeOnBackdrop onClose={onClose}>
    <div className="victory-content p-frame">
      <Celebration world={world} />
      <h2 tabIndex={-1}><img src={heading} alt="Geschafft!" /></h2>
      <div className="victory-stats">
        <div role="img" aria-label={itemLabel(world, crystals)}>
          <PixelNumber value={crystals} />{world === 'santa' ? <Gift /> : <Diamond />}
        </div>
        <div role="img" aria-label={steps + (steps === 1 ? ' Schritt' : ' Schritte')}>
          <PixelNumber value={steps} /><Footprints />
        </div>
      </div>
      <div className="victory-actions">
        <button {...controlKey()} aria-label="Levelauswahl" onClick={onHome}><LevelGrid /></button>
        <button {...controlKey()} aria-label="Noch einmal" onClick={onReplay}><Glyph code="reset" /></button>
        <button {...controlKey('green')} aria-label="Weiter" disabled={!onNext} onClick={onNext}><NextArrow /></button>
      </div>
    </div>
  </Modal>
}
