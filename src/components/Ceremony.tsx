import { useEffect, useRef, useState } from 'react'
import type { Stage } from '../data/winners'
import { REDUCED, burst } from '../lib/confetti'

const SEEN_KEY = 'desyp_ceremony_seen'
const DRUM_MS = 1800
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

  /** showModal은 첫 버튼(건너뛰기)에 포커스 테두리를 그린다. 제목 줄로 옮긴다 */
  const show = () => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    dialog.showModal()
    dialog.querySelector<HTMLElement>('.ceremony__kicker')?.focus()
  }
  const start = () => {
    setIndex(0)
    setDrumming(true)
    setRunning(true)
    show()
  }
  const close = () => dialogRef.current?.close()

  // 처음 보는 사람에게는 자동으로 띄운다
  useEffect(() => {
    if (running) show()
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
  const many = (stage?.winners.length ?? 0) > 3
  const next = () => {
    if (last) return close()
    setDrumming(true)
    setIndex(index + 1)
  }

  return (
    <>
      <button type="button" className="ceremony-open" onClick={start}>
        🎉 시상식 다시 보기
      </button>
      <dialog
        ref={dialogRef}
        className={`ceremony${drumming ? '' : ' ceremony--lit'}`}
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
        <div className="ceremony__rays" aria-hidden="true" />
        {!drumming && <div className="ceremony__flash" key={`flash${index}`} aria-hidden="true" />}
        <canvas ref={canvasRef} className="ceremony__confetti" aria-hidden="true" />

        <header className="ceremony__top">
          <ol className="ceremony__dots" aria-label={`${stages.length}단계 중 ${index + 1}단계`}>
            {stages.map((s, i) => (
              <li key={s.title} className={i === index ? 'is-now' : i < index ? 'is-done' : undefined} />
            ))}
          </ol>
          <button type="button" className="ceremony__skip" onClick={close}>
            건너뛰기
          </button>
        </header>

        {stage && (
          <div className={`ceremony__stage${many ? ' ceremony__stage--many' : ''}`} key={index}>
            <p className="ceremony__kicker" tabIndex={-1}>
              DE_SY_P AWARDS
            </p>
            <p className="ceremony__drum">{stage.drum}</p>

            {drumming ? (
              <div className="ceremony__drumroll" aria-hidden="true">
                <span className="ceremony__drum-icon">🥁</span>
                <p className="ceremony__dudu">두구두구두구두구</p>
                <span className="ceremony__bar">
                  <span />
                </span>
              </div>
            ) : (
              <div className="ceremony__reveal" aria-live="polite">
                {!many && <span className="ceremony__icon">{stage.icon ?? '🏆'}</span>}
                <h2 className="ceremony__title">{stage.title}</h2>
                <ul className="ceremony__winners">
                  {stage.winners.map((w, i) => (
                    <li key={`${w.receipt ?? ''}${w.name}`} style={{ animationDelay: `${120 + i * 70}ms` }}>
                      {w.receipt !== undefined && <span className="ceremony__no">No.{w.receipt}</span>}
                      <strong className="ceremony__name">{w.name}</strong>
                      {!many && <span className="ceremony__prize">{w.prize}</span>}
                    </li>
                  ))}
                </ul>
                <p className="ceremony__congrats">축하드립니다!</p>
              </div>
            )}
          </div>
        )}

        <footer className="ceremony__bottom">
          <button type="button" className="ceremony__next" onClick={next} disabled={drumming}>
            {drumming ? '두근두근…' : last ? '전체 결과 보기' : '다음 수상자 ▶'}
          </button>
        </footer>
      </dialog>
    </>
  )
}
