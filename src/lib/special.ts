/**
 * 응모 중 특별 번호를 받은 순간 띄우는 축하 팝업.
 * 당일 공개 전 번호는 숫자 대신 SHA-256(`desyp-lucky:<번호>`)만 둔다. 작은 수라 대입하면 찾을 수 있으니 비밀 보관이 아니라 가리기 용도다.
 */
const LUCKY_HASH = 'c082eeb2e194ce0458a43f94209d53bf15d629f37a830ae148988b8b3dcfcde1'

export type Special = { icon: string; title: string; body: string }

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** 특별 번호면 보여 줄 내용을, 아니면 null을 돌려준다 */
export async function specialFor(n: number): Promise<Special | null> {
  if (n === 1) return { icon: '🥇', title: '선착순 1등!', body: '가장 먼저 누르셨어요! 5만원 기프티콘 당첨이에요!' }
  try {
    if ((await sha256(`desyp-lucky:${n}`)) === LUCKY_HASH)
      return { icon: '🍀', title: '행운의 번호 당첨!', body: '이 번호는 특별한 번호예요! 3만원 기프티콘 당첨이에요!' }
  } catch {
    // crypto.subtle이 없는 환경(비 HTTPS 등)은 일반 팝업만 띄운다
  }
  return null
}
