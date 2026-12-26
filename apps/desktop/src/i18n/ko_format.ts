// Korean units for compact English intervals supplied by the gateway and the desktop timer.
// A countdown can include a clock (e.g. "2d 03:04:05"). Leave the time of day intact.
export function koreanTime(length: string): string {
  const text = String(length ?? '').trim()
  const clock = /^(\d+):(\d{2})$/.exec(text)
  const parts = clock
    ? [0, Math.floor(Number(clock[1]) / 60), Number(clock[1]) % 60, clock[2]]
    : /^(?:(\d+)d ?)?(?:(\d+)h ?)?(?:(\d+)m ?)?(?:(\d+)s)?$/.exec(text)?.slice(1)

  if (!text || !parts) {
    return text.replace(/^(\d+)d (?=\d\d:\d\d:\d\d$)/, '$1일 ')
  }
  return (
    ['일', '시간', '분', '초']
      .map((unit, i) => (Number(parts[i]) ? `${Number(parts[i])}${unit}` : ''))
      .filter(Boolean)
      .join(' ') || '0초'
  )
}

export function koreanWait(wait: string): string {
  const text = String(wait ?? '').trim()
  if (text === 'a few seconds') {
    return '몇 초'
  }
  const [, count, unit] = /^about (an?|\d+) (minute|hour)s?$/.exec(text) ?? []
  return unit ? `약 ${Number(count) || 1}${unit === 'hour' ? '시간' : '분'}` : text
}

const words = new Map([
  ['tools', '도구'],
  ['search', '검색'],
  ['extract', '추출']
])

export const koreanWord = (word: string) => words.get(word) ?? word

export const koreanRequest = (what: string) =>
  String(what)
    .replace(/^use the folder (.+)$/s, '$1 폴더 사용')
    .replace(/^reach (.+)$/s, '$1에 연결')
    .replace(/^run (.+)$/s, '$1 실행')

// The final consonant of a Hangul syllable determines the subject particle.
// Use a fixed noun for names with ambiguous pronunciation.
export function agentIs(agent: string): string {
  const name = String(agent ?? '').trim()
  if (!name || name === 'Hermes') {
    return 'Hermes가'
  }
  const normalized = name.normalize('NFC')
  const syllable = normalized.charCodeAt(normalized.length - 1) - 0xac00
  if (syllable >= 0 && syllable < 11172) {
    return name + (syllable % 28 === 0 ? '가' : '이')
  }
  return `${name} 에이전트가`
}

export const theModel = (model: string, particle: string) => `${model || '이'} 모델${particle}`
