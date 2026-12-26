import { cleanup, render, screen } from '@testing-library/react'
import { atom } from 'nanostores'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { NEW_SESSION_TITLE } from '@/lib/chat-runtime'

import { SessionDraftTitle } from './session-draft-title'

const shell = vi.hoisted(() => ({ portal: true, newSession: 'New session' }))
const drafts = vi.hoisted(() => ({ value: {} as Record<string, string> }))

vi.mock('@/store/shell-variant', () => ({ usePortalShell: () => shell.portal }))
vi.mock('@/i18n', () => ({
  useI18n: () => ({
    t: { sidebar: { nav: { 'new-session': shell.newSession }, row: { untitledPlaceholder: 'Untitled chat' } } }
  })
}))
vi.mock('@/store/composer', () => {
  const $draftTitles = atom<Record<string, string>>({})
  $draftTitles.listen(value => {
    drafts.value = value
  })

  return {
    $draftTitles,
    draftTitleIn: (titles: Record<string, string>, scope: null | string) => drafts.value[scope ?? 'main'] ?? ''
  }
})

afterEach(() => {
  cleanup()
  shell.portal = true
  shell.newSession = NEW_SESSION_TITLE
  drafts.value = {}
})

describe('the unsent chat tab label (HADESK-587)', () => {
  it('names the redesign draft "Untitled chat"', () => {
    render(<SessionDraftTitle scope={null} />)

    expect(screen.getByText('Untitled chat')).toBeTruthy()
  })

  it('keeps the classic placeholder', () => {
    shell.portal = false
    render(<SessionDraftTitle scope={null} />)

    expect(screen.getByText(NEW_SESSION_TITLE)).toBeTruthy()
  })

  it('uses the translated New session action for a classic Korean draft', () => {
    shell.portal = false
    shell.newSession = '새 세션'
    render(<SessionDraftTitle scope={null} />)

    expect(screen.getByText('새 세션')).toBeTruthy()
  })

  it('shows a typed prompt while its tab is open without confirming the chat', () => {
    drafts.value = { 'draft-1': 'Hello there' }
    render(<SessionDraftTitle scope="draft-1" />)

    expect(screen.getByText('Hello there')).toBeTruthy()
    expect(screen.queryByText('Untitled chat')).toBeNull()
  })
})
