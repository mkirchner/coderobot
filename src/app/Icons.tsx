import type { WorldProps } from '../world/stage'

export function itemLabel(world: WorldProps['world'], total: number, collected?: number) {
  const count = collected === undefined ? String(total) : `${collected} von ${total}`
  const plural = collected === undefined ? 'e' : 'en'
  return count + (world === 'santa' ? ' Geschenk' : ' Kristall') + (total === 1 ? '' : plural)
}

export function Gift() {
  return <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#302843" d="M2 0h5v2h2V0h5v5h2v5h-1v6H1v-6H0V5h2Z"/>
    <path fill="#f43154" d="M2 9h12v6H2Z"/>
    <path fill="#ab254e" d="M2 9h12v1H2ZM2 14h12v1H2Z"/>
    <path fill="#ff7060" d="M1 6h14v3H1Z"/>
    <path fill="#ffda38" d="M3 1h3v1h1v1H5V2H4v2h3v1H4V4H3ZM10 1h3v3h-1v1H9V4h3V2h-1v1H9V2h1ZM7 3h2v12H7Z"/>
    <path fill="#ffffae" d="M7 6h2v3H7ZM3 1h3v1H3ZM10 1h3v1h-3Z"/>
  </svg>
}

export function LevelGrid() {
  return <svg viewBox="0 0 11 11" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
    <path d="M0 0h5v5H0zM6 0h5v5H6zM0 6h5v5H0zM6 6h5v5H6z"/>
  </svg>
}

export function LevelCheck() {
  return <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
    <path fillRule="evenodd" d="M4 0h5v1h2v1h1v2h1v5h-1v2h-1v1H9v1H4v-1H2v-1H1V9H0V4h1V2h1V1h2Z
      M4 2h5v1h1v1h1v5h-1v1H9v1H4v-1H3V9H2V4h1V3h1Z"/>
    <path d="M10 10h3v1h1v1h1v1h1v3h-3v-1h-1v-1h-1v-1h-1Z"/>
    <path fill="#6fe2a1" d="M3 6h2v1h1V6h1V5h1V4h2v2H9v1H8v1H7v1H5V8H4V7H3Z"/>
  </svg>
}

export function Diamond() {
  return <svg width="33" height="33" aria-hidden="true" viewBox="0 0 11 11" shapeRendering="crispEdges">
    <path fill="#302843" d="M5.5 0 11 5.5 5.5 11 0 5.5Z"/>
    <path fill="#ffd45a" d="M5.5 1 10 5.5 5.5 10 1 5.5Z"/>
    <path fill="#fffbda" d="M2 5h1V4h1V3h1V2h1v2H5v1H4v1H2Z"/>
    <path fill="#f78c40" d="M2 6h1v1h1v1h1v1h1V8h1V7h1V6h1V5h1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2Z"/>
  </svg>
}

export function Footprints() {
  return <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="#8dd0fc" d="M2 5h3v1h1v2h1v4H2v-2H1V6h1ZM3 13h4v2H6v1H4v-1H3Z
      M11 0h3v1h1v4h-1v2H9V3h1V1h1ZM9 8h4v2h-1v1h-2v-1H9Z"/>
    <path fill="#dff6ff" d="M2 6h2v1H3v2H2ZM11 1h2v1h-1v1h-1Z"/>
  </svg>
}

export function NextArrow() {
  return <svg viewBox="0 0 15 13" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
    <path d="M6 0h3v1h1v1h1v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H6v-2h1v-1h1V9h1V8H0V5h9V4H8V3H7V2H6Z"/>
  </svg>
}
