// Handgesetzte Ziffern im 7 × 9-Raster des Schriftzugs „Geschafft!“.
const digits = [
  'M1 0h5v1h1v7H6v1H1V8H0V1h1ZM2 2v5h3V2Z',
  'M3 0h2v7h2v2H0V7h3V3H1V2h1V1h1Z',
  'M0 0h6v1h1v4H6v1H2v1h5v2H0V5h1V4h4V2H0Z',
  'M0 0h6v1h1v3H6v1h1v3H6v1H0V7h5V6H2V4h3V2H0Z',
  'M0 0h2v4h2V0h2v4h1v2H6v3H4V6H0Z',
  'M0 0h7v2H2v1h4v1h1v4H6v1H0V7h5V5H0Z',
  'M1 0h6v2H2v1h4v1h1v4H6v1H1V8H0V1h1ZM2 5v2h3V5Z',
  'M0 0h7v4H6v1H5v1H4v3H2V5h1V4h1V3h1V2H0Z',
  'M1 0h5v1h1v3H6v1h1v3H6v1H1V8H0V5h1V4H0V1h1ZM2 2v2h3V2ZM2 6v1h3V6Z',
  'M1 0h5v1h1v7H6v1H0V7h5V6H1V5H0V1h1ZM2 2v2h3V2Z',
]

export default function PixelNumber({ value }: { value: number }) {
  return <span className="pixel-number" aria-hidden="true">
    {[...String(value)].map((digit, index) =>
      <svg key={index} viewBox="0 0 7 10" shapeRendering="crispEdges" fillRule="evenodd">
        <path d={digits[Number(digit)]} transform="translate(0 1)" fill="#827bb2" />
        <path d={digits[Number(digit)]} fill="#fff4d8" />
      </svg>)}
  </span>
}
