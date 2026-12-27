import { createContext, useContext } from 'react'

export const strata = ['1', '2', '2Б'] as const
export type Stratum = typeof strata[number]
export type Pupil = { id: string; name: string; stratum: Stratum | null; xp: number; completed: number; lastLesson: string | null }
export type Homework = { id: string; title: string; stratum: Stratum; lesson: number; due: string; archived: boolean; done: boolean; submitted: number }
export type Snapshot = {
  isAdmin: boolean; stratum: Stratum | null; roster: Pupil[]; homework: Homework[]
  completedLessons: number[]; owned: string[]; coins: number; gems: number
  days: { day: string; lessons: number; xp: number }[]
}

export function schoolDate(offset = 0) {
  const at = new Date(Date.now() + offset * 86400000)
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Moscow', year: 'numeric', month: '2-digit', day: '2-digit' }).format(at)
}

export type School = Snapshot & {
  self: Pupil; streak: number; avatar: string; setAvatar: (value: string) => void
  mutate: (method: string, params: Record<string, unknown>) => Promise<boolean>
  reload: () => Promise<void>
}
export const SchoolContext = createContext<School | null>(null)

export function useSchool() {
  const school = useContext(SchoolContext)
  if (!school) throw new Error('SchoolProvider is required')
  return school
}
