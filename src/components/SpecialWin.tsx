import { useEffect, useRef } from 'react'
import { burst } from '../lib/confetti'
import type { Special } from '../lib/special'

export default function SpecialWin({ number, special, onClose }: { number: number; special: Special; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    dialog.showModal()
    if (canvasRef.current) burst(canvasRef.current)
    const id = window.setTimeout(() => canvasRef.current && burst(canvasRef.current), 900)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <dialog ref={dialogRef} className="special-win" aria-labelledby="special-win-title" onClose={onClose}>
      <canvas ref={canvasRef} className="special-win__confetti" aria-hidden="true" />
      <div className="special-win__card">
        <span className="special-win__icon" aria-hidden="true">
          {special.icon}
        </span>
        <p className="special-win__no">접수 번호 #{number}</p>
        <h2 id="special-win-title" className="special-win__title">
          {special.title}
        </h2>
        <p className="special-win__body">{special.body}</p>
        <p className="special-win__note">
          이 화면을 캡처해 두세요! 종료 후 입력한 Instagram 아이디로 DM 드릴게요.
          <br />
          응모는 계속할 수 있어요.
        </p>
        <button type="button" className="special-win__ok" onClick={() => dialogRef.current?.close()}>
          계속 응모하기
        </button>
      </div>
    </dialog>
  )
}
