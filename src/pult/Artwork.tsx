import { memo, type ReactNode } from 'react'
import { Glyph, type GlyphCode } from './Glyph'

// The reference uses two stair steps per corner. The same geometry is reused
// for bezels, embedded tiles and shadows. Coordinates are in design pixels.
function box(x: number, y: number, w: number, h: number, fill: string, cut: number) {
  const d = cut / 2
  return <path fill={fill} d={`M${x+cut} ${y} h${w-2*cut} v${d} h${d} v${d} h${d}
    v${h-2*cut} h-${d} v${d} h-${d} v${d} h-${w-2*cut} v-${d} h-${d} v-${d} h-${d}
    v-${h-2*cut} h${d} v-${d} h${d}z`} />
}

function Art({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return <svg className="p-art" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none"
    shapeRendering="crispEdges" aria-hidden="true" focusable="false">{children}</svg>
}

export const Rail = memo(function Rail({ dock = false }: { dock?: boolean }) {
  const w = 494, h = dock ? 102 : 124
  return <Art w={w} h={h}>
    {box(-3,-3,w+6,h+8,'#0e1028',16)}
    {box(0,0,w,h,'#dfa96e',16)}
    {box(4,4,w-8,h-8,'#382e4c',12)}
    {box(5,5,w-10,h-16,'#5f4756',10)}
    <rect x={16} width={w-32} height={3} fill="#ffe6ad"/>
    {[15,w-15].flatMap(x => [15,h-16].map(y => <g key={x+'-'+y}>
      {box(x-5,y-5,10,10,'#191931',2)}
      <rect x={x-3} y={y-3} width={6} height={6} fill="#dfa96e"/>
      <rect x={x-3} y={y-3} width={6} height={2} fill="#ffe6ad"/>
    </g>))}
  </Art>
})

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

const colors: Partial<Record<GlyphCode, string[]>> = {
  play: ['#6fe2a1','#359f78','#bdffdb'],
  step: ['#8dd0fc','#577dbb','#daf4ff'],
  stop: ['#ff817f','#b14662','#ffd2b8'],
  reset: ['#ffedcb','#c59268','#fffbe1'],
}

export const Key = memo(function Key({ code, scale, wide }: {
  code: GlyphCode; scale: number; wide?: boolean
}) {
  const control = colors[code]
  const [face, shade, glint] = control ?? colors.reset!
  const w = control ? 107 : wide ? 80 : 66, h = control ? 76 : 79
  const edge = control ? '#302843' : '#10152c'
  const inset = control ? 4 : 3
  return <>
    <Art w={w} h={h}>
      {box(0,5,w,h,edge,10)}
      {box(0,0,w,h,edge,10)}
      {box(inset,inset,w-2*inset,h-2*inset,shade,control ? 7 : 8)}
      {box(inset,inset,w-2*inset,h-(control ? 13 : 14),face,control ? 7 : 8)}
      <rect x={12} y={inset} width={w-24} height={control ? 3 : 4} fill={glint}/>
      {!control && [-8,0,8].map(x => <rect key={x} x={w/2+x-2} y={h-9} width={4} height={4} fill="#85563d"/>)}
    </Art>
    <Glyph code={code} scale={scale}/>
  </>
})

export function PopupFrame({ count, tip, above }: { count: number; tip: number; above: boolean }) {
  const w = 40 + 116 * count
  return <Art w={w} h={121}>
    {box(4,9,w,121,'#0c0926b0',16)}
    {box(0,0,w,121,'#100e28',16)}
    {box(3,3,w-6,115,'#e4b07e',14)}
    {box(7,7,w-14,107,'#302843',10)}
    <g transform={above ? 'translate(0 121) scale(1 -1)' : ''}>
      {Array.from({length: 5},(_,i) => <rect key={i} x={tip-3-4*i} y={-13+4*i}
        width={6+i*8} height={4} fill="#e4b07e"/>)}
    </g>
  </Art>
}
