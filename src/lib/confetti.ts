// 시상식과 특별 번호 팝업이 함께 쓰는 폭죽
export const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const COLORS = ['#ffd84d', '#ffb21c', '#2f9bff', '#ff5d8f', '#7cf2c8', '#ffffff', '#b98cff']

/** 캔버스 폭죽. 가운데 한 번 + 아래 양쪽 대포에서 쏘고, 끝나면 멈춘다. 라이브러리 없음 */
export function burst(canvas: HTMLCanvasElement) {
  if (REDUCED) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const dpr = window.devicePixelRatio || 1
  const w = (canvas.width = canvas.clientWidth * dpr)
  const h = (canvas.height = canvas.clientHeight * dpr)
  const make = (x: number, y: number, angle: number, spread: number, speed: number) => {
    const a = angle + (Math.random() - 0.5) * spread
    const v = speed * (0.5 + Math.random() * 0.7) * dpr
    return {
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      s: (5 + Math.random() * 6) * dpr,
      r: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.4,
      c: COLORS[(Math.random() * COLORS.length) | 0],
    }
  }
  const parts = [
    ...Array.from({ length: 110 }, () => make(w / 2, h * 0.42, 0, Math.PI * 2, 11)),
    ...Array.from({ length: 70 }, () => make(0, h, -Math.PI / 3, 0.7, 24)),
    ...Array.from({ length: 70 }, () => make(w, h, (-Math.PI * 2) / 3, 0.7, 24)),
  ]
  const end = performance.now() + 3200
  const tick = (now: number) => {
    ctx.clearRect(0, 0, w, h)
    for (const p of parts) {
      p.vy += 0.32 * dpr
      p.vx *= 0.985
      p.vy *= 0.985
      p.x += p.vx
      p.y += p.vy
      p.r += p.spin
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.r)
      ctx.fillStyle = p.c
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2)
      ctx.restore()
    }
    if (now < end) requestAnimationFrame(tick)
    else ctx.clearRect(0, 0, w, h)
  }
  requestAnimationFrame(tick)
}
