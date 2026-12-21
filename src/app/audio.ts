let engine: AudioContext | undefined

export function unlockSound() {
  if (!window.AudioContext) return
  engine ??= new AudioContext()
  if (engine.state === 'suspended') void engine.resume()
}

export function silence() {
  if (engine) void engine.close()
  engine = undefined
}

export function playTone(notes: number[]) {
  if (!engine || document.hidden) return
  const ctx = engine
  notes.forEach((hz, i) => {
    const start = ctx.currentTime + i * 0.095
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.value = hz
    gain.gain.setValueAtTime(0.055, start)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.18)
    osc.connect(gain).connect(ctx.destination)
    osc.start(start)
    osc.stop(start + 0.19)
  })
}
