/**
 * 이벤트 종료 후 운영진이 확정한 당첨자. 비어 있으면 종료 화면은 서버의 당첨 번호만 보여 준다.
 * instagram에는 반드시 가린 값(예: de***p)만 넣는다. 이 파일은 공개 저장소와 사이트 JS에 그대로 노출된다.
 */
export interface Winner {
  receipt: number;
  instagram: string;
  prize: "5만원" | "3만원" | "1만원";
  /** 예: 첫 번째 응모 */
  note?: string;
}

export const WINNERS: Winner[] = [];
