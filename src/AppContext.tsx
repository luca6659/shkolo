import { createContext, useContext } from 'react'
import type { PupilProfile, SavedName } from './lib/profiles'
import type { PageId, Subject } from './types'

export type Toast = { title: string; text?: string } | null

export type AppContextValue = {
  user: PupilProfile | null
  ready: boolean
  profiles: SavedName[]
  chooseName: (name: string) => Promise<string | null>
  switchProfile: () => Promise<void>
  page: PageId
  setPage: (page: PageId) => void
  subject: Subject
  setSubjectId: (id: string) => void
  lessonOpen: boolean
  activeLessonId: number
  startLesson: (lessonId?: number) => void
  closeLesson: () => void
  dark: boolean
  setDark: (value: boolean) => void
  sound: boolean
  setSound: (value: boolean) => void
  notifications: boolean
  setNotifications: (value: boolean) => void
  parentMode: boolean
  setParentMode: (value: boolean) => void
  toast: Toast
  showToast: (title: string, text?: string) => void
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used inside AppProvider')
  return context
}
