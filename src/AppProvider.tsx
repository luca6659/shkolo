import { useEffect, useState, type ReactNode } from 'react'
import { AppContext, type AppContextValue, type Toast } from './AppContext'
import { subjects } from './data'
import { supabase } from './lib/supabase'
import { clearSelection, restoreSelection, savedNames, selectName, type PupilProfile } from './lib/profiles'
import type { PageId } from './types'

function stored<T>(key: string, initial: T): T {
  try {
    const value = localStorage.getItem(`shkolo-${key}`)
    return value ? JSON.parse(value) : initial
  } catch {
    return initial
  }
}

function savePreference(key: string, enabled: boolean) {
  try {
    localStorage.setItem('shkolo-' + key, JSON.stringify(enabled))
  } catch {
    // Keep using the current setting in memory when storage is unavailable.
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<PupilProfile | null>(null)
  const [ready, setReady] = useState(false)
  const [profiles, setProfiles] = useState(savedNames)
  const [page, setPage] = useState<PageId>('home')
  const [subjectId, setSubjectId] = useState('speaking')
  const [lessonOpen, setLessonOpen] = useState(false)
  const [activeLessonId, setActiveLessonId] = useState(1)
  const [dark, setDark] = useState(() => stored('dark', false))
  const [sound, setSound] = useState(() => stored('sound', true))
  const [notifications, setNotifications] = useState(() => stored('notifications', true))
  const [parentMode, setParentMode] = useState(false)
  const [toast, setToast] = useState<Toast>(null)

  const subject = subjects.find((item) => item.id === subjectId) ?? subjects[0]

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    savePreference('dark', dark)
  }, [dark])

  useEffect(() => { savePreference('sound', sound) }, [sound])
  useEffect(() => { savePreference('notifications', notifications) }, [notifications])

  useEffect(() => {
    let active = true
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return
      if (session && !session.user.is_anonymous) {
        // Only the existing verified session may access a previous school account.
        const { id, user_metadata } = session.user
        setUser({ id, name: user_metadata?.name ?? '', client: supabase })
        setReady(true)
      } else if (event === 'INITIAL_SESSION') {
        void restoreSelection().then(profile => {
          if (active) setUser(profile)
        }).catch(() => { if (active) clearSelection() }).finally(() => { if (active) setReady(true) })
      } else if (event === 'SIGNED_OUT') {
        setUser(current => current?.client === supabase ? null : current)
        setReady(true)
      }
    })
    const syncNames = () => setProfiles(savedNames())
    window.addEventListener('storage', syncNames)
    return () => {
      active = false
      data.subscription.unsubscribe()
      window.removeEventListener('storage', syncNames)
    }
  }, [])

  const chooseName = async (name: string) => {
    try {
      const profile = await selectName(name)
      setProfiles(savedNames())
      setUser(profile)
      setPage('home')
      setLessonOpen(false)
      setParentMode(false)
      setSubjectId('speaking')
      setToast(null)
      return null
    } catch (error) {
      if (error instanceof Error && !(error instanceof DOMException)) return error.message
      return 'Разреши сохранение данных сайта в браузере и попробуй снова.'
    }
  }

  const switchProfile = async () => {
    if (user?.client === supabase) {
      if (!window.confirm('Завершить текущий сеанс? Вернуться в этот школьный профиль только по имени не получится.')) return
      const { error } = await supabase.auth.signOut({ scope: 'local' })
      if (error) { showToast('Не удалось завершить сеанс', 'Проверь подключение и попробуй снова.'); return }
    }
    clearSelection()
    setUser(null)
    setPage('home')
    setLessonOpen(false)
    setParentMode(false)
    setToast(null)
  }

  const showToast = (title: string, text?: string) => {
    setToast({ title, text })
    window.setTimeout(() => setToast(null), 3200)
  }

  const value: AppContextValue = {
    user, ready, profiles, chooseName, switchProfile,
    page, setPage, subject, setSubjectId, lessonOpen, activeLessonId,
    startLesson: (lessonId = 1) => { setToast(null); setActiveLessonId(lessonId); setLessonOpen(true) }, closeLesson: () => setLessonOpen(false),
    dark, setDark, sound, setSound, notifications, setNotifications, parentMode, setParentMode,
    toast, showToast,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
