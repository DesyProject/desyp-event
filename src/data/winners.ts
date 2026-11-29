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

/** 시상식 첫 화면에 보여 줄 전체 집계. 이벤트 후 운영진이 채운다 */
export const SUMMARY: { clicks: number; people: number } | null = { clicks: 10926, people: 48 }

export const CEREMONY: Stage[] = [
  {
    icon: '🥇',
    drum: '가장 먼저 버튼을 누른 분은…',
    title: '선착순 1등',
    winners: [{ receipt: 1, name: '@ca***k', prize: '5만원' }],
  },
  {
    icon: '🎂',
    drum: '1129는 저희 대시프 이벤트 날입니다!\n1129번째로 응모하신 분은…',
    title: '1129번째 응모자',
    winners: [{ receipt: 1129, name: '@st***2', prize: '3만원' }],
  },
  {
    icon: '🔥',
    drum: '끈기로 가장 마지막까지 눌러 주신 분은…',
    title: '끈기상 · 마지막 응모',
    winners: [{ receipt: 10926, name: '@st***2', prize: '5만원' }],
  },
  {
    icon: '👑',
    drum: '사전등록 추천왕은…',
    title: '추천왕',
    winners: [
      { name: 'ar***@naver.com', prize: '1위 · 3만원' },
      { name: 'll***@naver.com', prize: '2위 · 1만원' },
    ],
  },
  {
    icon: '🍀',
    drum: '마지막으로 랜덤 번호 15명은…',
    title: '행운의 랜덤 15명 · 각 1만원',
    winners: [
      { receipt: 127, name: '@th***n', prize: '1만원' },
      { receipt: 546, name: '@ca***k', prize: '1만원' },
      { receipt: 617, name: '@ye***e', prize: '1만원' },
      { receipt: 1669, name: '@se***k', prize: '1만원' },
      { receipt: 2166, name: '@si***1', prize: '1만원' },
      { receipt: 3424, name: '@ta***8', prize: '1만원' },
      { receipt: 3765, name: '@__***n', prize: '1만원' },
      { receipt: 4504, name: '@ke***0', prize: '1만원' },
      { receipt: 5194, name: '@ho***_', prize: '1만원' },
      { receipt: 6627, name: '@lo***d', prize: '1만원' },
      { receipt: 6946, name: '@wi***y', prize: '1만원' },
      { receipt: 7242, name: '@ka***a', prize: '1만원' },
      { receipt: 8014, name: '@jw***2', prize: '1만원' },
      { receipt: 8671, name: '@al***4', prize: '1만원' },
      { receipt: 9051, name: '@fo***6', prize: '1만원' },
    ],
  },
]
