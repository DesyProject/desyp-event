import { SUMMARY, type Stage } from '../data/winners'

/** 시상식 뒤 남는 전체 결과. 이름은 이미 가린 값만 받는다 */
export default function Awards({ stages, myReceipts }: { stages: Stage[]; myReceipts: number[] }) {
  return (
    <div className="awards">
      <p className="awards__kicker">DE_SY_P AWARDS</p>
      <p className="awards__title">당첨자 발표</p>
      {SUMMARY && (
        <p className="awards__summary">
          총 <b>{SUMMARY.clicks.toLocaleString('ko-KR')}</b>번의 클릭 · <b>{SUMMARY.people}</b>명 참여
        </p>
      )}
      {stages.map((stage) => {
        const many = stage.winners.length > 3
        return (
          <section key={stage.title} className={`awards__group${many ? ' awards__group--many' : ''}`}>
            <h3 className="awards__stage">
              <span aria-hidden="true">{stage.icon ?? '🏆'}</span> {stage.title}
            </h3>
            <ul>
              {stage.winners.map((w) => {
                const me = w.receipt !== undefined && myReceipts.includes(w.receipt)
                return (
                  <li key={`${w.receipt ?? ''}${w.name}`} className={me ? 'awards__me' : undefined}>
                    {w.receipt !== undefined && <span className="awards__no">No.{w.receipt}</span>}
                    <span className="awards__name">{w.name}</span>
                    {!many && <span className="awards__prize">{w.prize}</span>}
                    {me && <span className="awards__me-badge">나!</span>}
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
      <p className="awards__dm">
        🎉 당첨자분들께는 <b>오늘 중으로 Instagram DM</b>으로 연락드릴게요.
        <br />
        DM <b>메시지 요청함</b>도 꼭 확인해 주세요!
        <br />
        <span>추천왕은 네이버 이메일로 연락드려요.</span>
      </p>
    </div>
  )
}
