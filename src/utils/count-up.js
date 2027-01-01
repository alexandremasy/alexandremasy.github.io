// Runs a progress from 0 to 1, slowing down at the end. Returns a function that stops it.
// With reduced motion the progress goes straight to 1.
export function countUp(onProgress, { delay = 0, duration = 1400 } = {}){
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    onProgress(1)
    return () => {}
  }

  let frame = null
  const start = performance.now() + delay
  const tick = now => {
    const t = Math.min(Math.max((now - start) / duration, 0), 1)
    onProgress(1 - Math.pow(1 - t, 4))
    if (t < 1) frame = requestAnimationFrame(tick)
  }

  onProgress(0)
  frame = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(frame)
}
