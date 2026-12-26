// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'

import { firstTimeCopy } from '@/app/discovery/first-time-copy'
import { settingsHomeCopy } from '@/app/settings/settings-home-copy'
import { reasoningEffortLabel } from '@/lib/reasoning-effort'
import { KANBAN_LOCALES } from '@/plugins/kanban/i18n'

import { koreanRequest, koreanTime, koreanWait } from './ko_format'
import { registerPluginLocales, translatePlugin } from './plugin-i18n'
import { registerAppLocale, resetAppLocaleRegistry, resolveTranslations } from './registry'

afterEach(() => resetAppLocaleRegistry())

describe('bundled Korean', () => {
  it('uses the terminology of the current shell without a gateway or a language pack', () => {
    const classic = resolveTranslations('ko', 'classic')
    const redesigned = resolveTranslations('ko', 'redesign')

    expect(classic.sidebar.sessions).toBe('세션')
    expect(classic.sidebar.nav.artifacts).toBe('아티팩트')
    expect(classic.profiles.count(3)).toBe('프로필 3개')
    expect(classic.settings.sections.browser).toBe('브라우저')
    expect(redesigned.sidebar.sessions).toBe('대화')
    expect(redesigned.sidebar.nav.artifacts).toBe('라이브러리')
    expect(redesigned.profiles.count(3)).toBe('에이전트 3개')
    expect(redesigned.composer.commandDescs['/heartbeat']).toContain('반복 프롬프트')
    expect(firstTimeCopy('ko').splash.theme.artwork.none).toBe('배경 없음')
  })

  it('restores both the catalog and redesigned settings when a pack is removed', () => {
    const previous = settingsHomeCopy('ko').rows.appearance
    const remove = registerAppLocale(
      'ko',
      {
        translations: { 'common.save': '저장하기', 'redesign.settingsHome.rows.appearance': '화면 설정' }
      },
      'plugin:ko-test'
    )
    expect(resolveTranslations('ko').common.save).toBe('저장하기')
    expect(resolveTranslations('ko').common.cancel).toBe('취소')
    expect(settingsHomeCopy('ko').rows.appearance).toBe('화면 설정')
    remove()
    expect(resolveTranslations('ko').common.save).toBe('저장')
    expect(settingsHomeCopy('ko').rows.appearance).toBe(previous)
  })

  it('uses Korean subject particles without changing the spelling of the chosen name', () => {
    const { composer } = resolveTranslations('ko')
    const name = '하늘'.normalize('NFD')
    expect(composer.hermesListening('하나')).toBe('하나가 듣는 중…')
    expect(composer.hermesTalking('하늘')).toBe('하늘이 말하는 중…')
    expect(composer.hermesTalking(name)).toBe(`${name}이 말하는 중…`)
    expect(composer.hermesTalking('Hermes')).toBe('Hermes가 말하는 중…')
    expect(composer.hermesListening('A17')).toBe('A17 에이전트가 듣는 중…')
  })

  it('localizes compact durations and requests while preserving names and command arguments', () => {
    expect(koreanTime('1d 2h 3m 4s')).toBe('1일 2시간 3분 4초')
    expect(koreanTime('61:07')).toBe('1시간 1분 7초')
    expect(koreanTime('2d 01:23:45')).toBe('2일 01:23:45')
    expect(koreanTime('0s')).toBe('0초')
    expect(koreanTime('12:34:56')).toBe('12:34:56')
    expect(koreanWait('about an hour')).toBe('약 1시간')
    expect(koreanWait('about 15 minutes')).toBe('약 15분')
    expect(koreanRequest('run echo "hello world"')).toBe('echo "hello world" 실행')
    expect(koreanRequest('use the folder /tmp/작업 자료')).toBe('/tmp/작업 자료 폴더 사용')
  })

  it('keeps both the selected and effective effort visible in short Korean labels', () => {
    const copy = { locale: 'ko', t: resolveTranslations('ko') }
    expect(reasoningEffortLabel('medium', undefined, copy)).toBe('보통')
    expect(reasoningEffortLabel('ultra', 'max', copy)).toBe('최상→최대')
    expect(reasoningEffortLabel('none', undefined, copy)).toBe('꺼짐')
    expect(reasoningEffortLabel('custom', undefined, copy)).toBe('custom')
  })

  it('preserves counts and assignment names in the Kanban plugin', () => {
    const remove = registerPluginLocales('kanban', KANBAN_LOCALES)
    try {
      expect(translatePlugin('kanban', 'ko', 'countTip', [2, 5])).toBe('칸반 · 실행 중 2개, 준비됨 5개')
      expect(translatePlugin('kanban', 'ko', 'evtCreated', [null, '하늘'])).toBe('생성됨 · 하늘 님에게 배정됨')
      expect(translatePlugin('kanban', 'ko', 'evtCreated', [null, null])).toBe('생성됨')
      expect(translatePlugin('kanban', 'ko', 'blockKindTip', ['needs_input'])).toContain('사용자 입력')
    } finally {
      remove()
    }
  })
})
