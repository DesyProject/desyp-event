/**
 * 이벤트 종료 후 운영진이 채우는 시상식 데이터. 비어 있으면 종료 화면은 서버의 당첨 번호만 보여 준다.
 * 이 파일은 공개 저장소와 사이트 JS에 그대로 노출된다. 이름에는 반드시 가린 값(예: de***p)만 넣고,
 * 당일 공개 전인 문구(특정 번호의 의미 등)는 이벤트가 끝난 뒤에 넣는다.
 */
export interface Winner {
  /** 이벤트 당첨은 접수 번호, 추천왕은 비운다 */
  receipt?: number
  name: string
  prize: string
}

export interface Stage {
  /** 공개될 때 크게 보여 줄 이모지. 없으면 🏆 */
  icon?: string
  /** 북소리 동안 보여 줄 앞 문장 */
  drum: string
  /** 펑! 과 함께 나오는 제목 */
  title: string
  winners: Winner[]
}

export const CEREMONY: Stage[] = []
