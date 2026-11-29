import { useEffect, useRef, useState } from 'react'
import type { Stage } from '../data/winners'

const SEEN_KEY = 'desyp_ceremony_seen'
const DRUM_MS = 1800
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** 캔버스 폭죽. 라이브러리 없이 한 번 터뜨리고 끝나면 멈춘다 */
function burst(canvas: HTMLCanvasElement) {
  if (REDUCED) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const dpr = window.devicePixelRatio || 1
  const w = (canvas.width = canvas.clientWidth * dpr)
  const h = (canvas.height = canvas.clientHeight * dpr)
  const colors = ['#ffd84d', '#2f9bff', '#ff5d8f', '#7cf2c8', '#ffffff', '#b98cff']
  const parts = Array.from({ length: 160 }, () => {
    const a = Math.random() * Math.PI * 2
    const v = (4 + Math.random() * 9) * dpr
    return {
      x: w / 2,
      y: h * 0.4,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 4 * dpr,
      s: (4 + Math.random() * 6) * dpr,
      r: Math.random() * Math.PI,
      c: colors[(Math.random() * colors.length) | 0],
    }
  })
  const end = performance.now() + 2600
  const tick = (now: number) => {
    ctx.clearRect(0, 0, w, h)
    for (const p of parts) {
      p.vy += 0.25 * dpr
      p.vx *= 0.99
      p.x += p.vx
      p.y += p.vy
      p.r += 0.2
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

function seen(): boolean {
  try {
    return localStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

/** 종료 후 시상식 인트로. 단계마다 북소리 → 펑! 으로 당첨자를 공개한다. 처음 한 번 자동으로 뜨고 버튼으로 다시 본다 */
export default function Ceremony({ stages }: { stages: Stage[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [index, setIndex] = useState(0)
  const [drumming, setDrumming] = useState(true)
  const [running, setRunning] = useState(() => !seen())

  const start = () => {
    setIndex(0)
    setDrumming(true)
    setRunning(true)
    dialogRef.current?.showModal()
  }
  const close = () => dialogRef.current?.close()

  // 처음 보는 사람에게는 자동으로 띄운다
  useEffect(() => {
    if (running && !dialogRef.current?.open) dialogRef.current?.showModal()
  }, [running])

  // 단계가 바뀌면 북소리 뒤에 공개하고 폭죽을 터뜨린다
  useEffect(() => {
    if (!running) return
    const id = window.setTimeout(
      () => {
        setDrumming(false)
        if (canvasRef.current) burst(canvasRef.current)
      },
      REDUCED ? 300 : DRUM_MS,
    )
    return () => window.clearTimeout(id)
  }, [index, running])

  const stage = stages[index]
  const last = index === stages.length - 1
  const next = () => {
    if (last) return close()
    setDrumming(true)
    setIndex(index + 1)
  }

  return (
    <>
      <button type="button" className="tutorial-open" onClick={start}>
        🎉 시상식 다시 보기
      </button>
      <dialog
        ref={dialogRef}
        className="ceremony"
        aria-label="당첨자 시상식"
        onClose={() => {
          setRunning(false)
          try {
            localStorage.setItem(SEEN_KEY, '1')
          } catch {
            // 저장소가 막힌 브라우저
          }
        }}
      >
        <canvas ref={canvasRef} className="ceremony__confetti" aria-hidden="true" />
        <button type="button" className="ceremony__skip" onClick={close}>
          건너뛰기
        </button>
        {stage && (
          <div className="ceremony__stage" key={index}>
            {/* 열리자마자 건너뛰기 버튼에 포커스 테두리가 생기지 않게 첫 포커스를 여기로 둔다 */}
            <p className="ceremony__count" tabIndex={-1} autoFocus>
              {index + 1} / {stages.length}
            </p>
            <p className={`ceremony__drum${drumming ? ' ceremony__drum--on' : ''}`}>{stage.drum}</p>
            {drumming ? (
              <p className="ceremony__dudu" aria-hidden="true">
                두구두구두구두구…
              </p>
            ) : (
              <div className="ceremony__reveal" aria-live="polite">
                <h2 className="ceremony__title">{stage.title}</h2>
                <ul className={`ceremony__winners${stage.winners.length > 3 ? ' ceremony__winners--many' : ''}`}>
                  {stage.winners.map((w, i) => (
                    <li key={`${w.receipt ?? ''}${w.name}`} style={{ animationDelay: `${i * 80}ms` }}>
                      {w.receipt !== undefined && <span className="ceremony__no">#{w.receipt}</span>}
                      <span className="ceremony__name">{w.name}</span>
                      <span className="ceremony__prize">{w.prize}</span>
                    </li>
                  ))}
                </ul>
                <p className="ceremony__congrats">축하드립니다! 🎉</p>
              </div>
            )}
            <button type="button" className="onboarding__cta ceremony__next" onClick={next} disabled={drumming}>
              {last ? '전체 결과 보기' : '다음 ▶'}
            </button>
          </div>
        )}
      </dialog>
    </>
  )
}
