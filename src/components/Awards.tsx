import type { Winner } from "../data/winners";

const PRIZES = [
  { prize: "5만원", medal: "🥇" },
  { prize: "3만원", medal: "🥈" },
  { prize: "1만원", medal: "🎁" },
] as const;

/** 종료 후 당첨자 발표. 아이디는 이미 가린 값만 받는다 */
export default function Awards({
  winners,
  myReceipts,
}: {
  winners: Winner[];
  myReceipts: number[];
}) {
  return (
    <div className="awards">
      <p className="awards__title">🏆 당첨자 발표</p>
      {PRIZES.map(({ prize, medal }) => {
        const list = winners.filter((w) => w.prize === prize);
        if (list.length === 0) return null;
        return (
          <section
            key={prize}
            className={`awards__group awards__group--${list.length > 3 ? "many" : "few"}`}
          >
            <h3 className="awards__prize">
              {medal} {prize} <span>{list.length}명</span>
            </h3>
            <ul>
              {list.map((w) => (
                <li
                  key={w.receipt}
                  className={
                    myReceipts.includes(w.receipt) ? "awards__me" : undefined
                  }
                >
                  <span className="awards__no">#{w.receipt}</span>
                  <span className="awards__id">@{w.instagram}</span>
                  {w.note && <span className="awards__note">{w.note}</span>}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <p className="awards__dm">
        축하드려요! 🎉 당첨자분들께는 <b>오늘 중으로 Instagram DM</b>으로
        연락드릴게요.
        <br />
        DM <b>메시지 요청함</b>도 꼭 확인해 주세요 📩
      </p>
    </div>
  );
}
