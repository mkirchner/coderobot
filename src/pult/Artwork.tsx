import { memo, type CSSProperties, type ReactNode } from 'react'
import { Glyph, type GlyphCode } from './Glyph'

// The reference uses two stair steps per corner. The same geometry is reused
// for bezels, embedded tiles and shadows. Coordinates are in design pixels.
function boxPath(x: number, y: number, w: number, h: number, cut: number) {
  const d = cut / 2
  return `M${x+cut} ${y} h${w-2*cut} v${d} h${d} v${d} h${d}
    v${h-2*cut} h-${d} v${d} h-${d} v${d} h-${w-2*cut} v-${d} h-${d} v-${d} h-${d}
    v-${h-2*cut} h${d} v-${d} h${d}z`
}

function box(x: number, y: number, w: number, h: number, fill: string, cut: number) {
  return <path fill={fill} d={boxPath(x,y,w,h,cut)} />
}

function Art({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return <svg className="p-art" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none"
    shapeRendering="crispEdges" aria-hidden="true" focusable="false">{children}</svg>
}

export const Frame = memo(function Frame({ height: h, fn }: { height: number; fn: boolean }) {
  return <Art w={478} h={h}>
    {box(-3,-2,484,h+9,'#0b0a21',14)}
    {box(0,0,478,h,fn ? '#b699fb' : '#827bb2',12)}
    {box(3,3,472,h-6,'#38375d',10)}
    {box(7,7,464,h-14,'#252441',8)}
    <path d={Array.from({ length: Math.floor((h-20)/4) }, (_,i) => `M8 ${10+i*4}h462`).join('')}
      stroke="#19152c" opacity=".39"/>
  </Art>
})

export const Well = memo(function Well({ code, scale, cursor = false }: {
  code?: GlyphCode; scale: number; cursor?: boolean
}) {
  return <>
    <Art w={98} h={80}>
      {cursor && <>
        {box(-5,-5,108,90,'#100e28',12)}
        {box(-4,-4,106,88,'#ffd45a',12)}
        <rect x="8" y="-4" width="82" height="3" fill="#fff3ac"/>
      </>}
      {code ? <>
        {box(0,0,98,80,cursor ? '#ffd45a' : '#695498',8)}
        {box(3,3,92,74,'#17152f',6)}
        {box(6,6,86,68,'#bda9ef',4)}
        <rect x="10" y="6" width="78" height="3" fill="#dcd0ff"/>
      </> : <>
        {box(0,0,98,80,cursor ? '#ffd45a' : '#514e78',9)}
        {box(3,3,92,74,'#0e1028',6)}
        {box(4,8,90,68,cursor ? '#302843' : '#1a1b37',5)}
      </>}
    </Art>
    {code && <Glyph code={code} scale={scale}/>}
  </>
})

// Slice the original 107 × 76 control at its flat edges. Long dialog labels
// can stretch the center without stretching the steps or the five-pixel shadow.
function controlImage(face: string, shade: string, glint: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="107" height="81" shape-rendering="crispEdges">
    <path fill="#302843" d="${boxPath(0,5,107,76,10)} ${boxPath(0,0,107,76,10)}"/>
    <path fill="${shade}" d="${boxPath(4,4,99,68,7)}"/>
    <path fill="${face}" d="${boxPath(4,4,99,63,7)}"/>
    <rect x="12" y="4" width="83" height="3" fill="${glint}"/>
  </svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

const controls = {
  green: controlImage('#6fe2a1','#359f78','#bdffdb'),
  blue: controlImage('#8dd0fc','#577dbb','#daf4ff'),
  red: controlImage('#ff817f','#b14662','#ffd2b8'),
  cream: controlImage('#ffedcb','#c59268','#fffbe1'),
}

export function controlKey(color: keyof typeof controls = 'cream', style?: CSSProperties) {
  return { className: 'p-key p-control', style: { borderImageSource: controls[color], ...style } }
}

export const Key = memo(function Key({ code, scale, wide }: {
  code: GlyphCode; scale: number; wide?: boolean
}) {
  const w = wide ? 80 : 66, h = 79
  return <>
    <Art w={w} h={h}>
      {box(0,5,w,h,'#10152c',10)}
      {box(0,0,w,h,'#10152c',10)}
      {box(3,3,w-6,h-6,'#c59268',8)}
      {box(3,3,w-6,h-14,'#ffedcb',8)}
      <rect x={12} y={3} width={w-24} height={4} fill="#fffbe1"/>
      {[-8,0,8].map(x => <rect key={x} x={w/2+x-2} y={h-9} width={4} height={4} fill="#85563d"/>)}
    </Art>
    <Glyph code={code} scale={scale}/>
  </>
})

export function PopupTip({ count, tip, above }: { count: number; tip: number; above: boolean }) {
  const w = 40 + 116 * count
  return <Art w={w} h={121}>
    <g transform={above ? 'translate(0 121) scale(1 -1)' : ''}>
      {Array.from({length: 5},(_,i) => <rect key={i} x={tip-3-4*i} y={-13+4*i}
        width={6+i*8} height={4} fill="#dfa96e"/>)}
    </g>
  </Art>
}
