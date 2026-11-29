import type { Stage } from '../data/winners'

/** 시상식 뒤 남는 전체 결과. 이름은 이미 가린 값만 받는다 */
export default function Awards({ stages, myReceipts }: { stages: Stage[]; myReceipts: number[] }) {
  return (
    <div className="awards">
      <p className="awards__title">🏆 당첨자 발표</p>
      {stages.map((stage) => (
        <section
          key={stage.title}
          className={`awards__group awards__group--${stage.winners.length > 3 ? 'many' : 'few'}`}
        >
          <h3 className="awards__prize">{stage.title}</h3>
          <ul>
            {stage.winners.map((w) => (
              <li
                key={`${w.receipt ?? ''}${w.name}`}
                className={w.receipt !== undefined && myReceipts.includes(w.receipt) ? 'awards__me' : undefined}
              >
                {w.receipt !== undefined && <span className="awards__no">#{w.receipt}</span>}
                <span className="awards__id">{w.name}</span>
                <span className="awards__note">{w.prize}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="awards__dm">
        축하드려요! 🎉 당첨자분들께는 <b>오늘 중으로 Instagram DM</b>으로 연락드릴게요.
        <br />
        DM <b>메시지 요청함</b>도 꼭 확인해 주세요 📩 추천왕은 네이버 이메일로 연락드려요.
      </p>
    </div>
  )
}
