import { Glyph } from '../pult/Glyph'
import { Modal } from './Dialog'
import robot from './robot.png'
import heading from './geschafft.svg'
import './success.css'

interface SuccessProps {
  number: number
  title: string
  steps: number
  onNext?: () => void
  onReplay: () => void
  onHome: () => void
  onClose: () => void
}

function Celebration() {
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
    <img alt="" src={robot} />
  </div>
}

export default function Success({ number, title, steps, onNext, onReplay, onHome, onClose }: SuccessProps) {
  const overview = <button onClick={onHome}>
    <svg width="20" height="20" viewBox="0 0 5 5" fill="currentColor" aria-hidden="true">
      <path d="M0 0h2v2H0zM3 0h2v2H3zM0 3h2v2H0zM3 3h2v2H3z"/>
    </svg>
    Levelauswahl
  </button>

  return <Modal title="Geschafft!" className="victory" onClose={onClose}>
    <div className="victory-content">
      <Celebration />
      <h2><span>Geschafft!</span><img src={heading} alt="" /></h2>
      <p className="victory-level">
        <img alt="" src={import.meta.env.BASE_URL + 'menus/badge.png'} />
        <span><strong>{String(number).padStart(2, '0')}</strong> {title}</span>
      </p>
      <p>In {steps === 1 ? 'einem Schritt' : steps + ' Schritten'} am Ziel.</p>
      <div className="victory-actions">
        {onNext ? <button onClick={onNext}><Glyph code="play" />Weiter</button> : overview}
        <button onClick={onReplay}><Glyph code="reset" scale={1.5} />Noch einmal</button>
        {onNext && overview}
      </div>
      <button className="victory-close" aria-label="Schließen" onClick={onClose}>
        <svg width="21" height="21" viewBox="0 0 7 7" fill="currentColor" aria-hidden="true">
          <path d="M0 0h2v1h1v1h1V1h1V0h2v2H6v1H5v1h1v1h1v2H5V6H4V5H3v1H2v1H0V5h1V4h1V3H1V2H0Z"/>
        </svg>
      </button>
    </div>
  </Modal>
}
