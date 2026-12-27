import { pupilClient, supabase } from './supabase'

export type SavedName = { key: string; name: string; online: boolean }
export type PupilProfile = {
  id: string
  client: typeof supabase | null
  name: string
}

const namesKey = 'shkolo-pupils-v1'
const currentKey = 'shkolo-current-pupil'
const online = import.meta.env.VITE_SCHOOL_ANONYMOUS === 'true'

export function savedNames(): SavedName[] {
  try {
    const items = JSON.parse(localStorage.getItem(namesKey) || '[]')
    if (!Array.isArray(items)) return []
    return items.filter(item => typeof item?.key === 'string' && /^[a-f0-9-]{36}$/.test(item.key)
      && typeof item.name === 'string' && item.name.trim() && typeof item.online === 'boolean')
  } catch {
    return []
  }
}

export function clearSelection() {
  try { sessionStorage.removeItem(currentKey) } catch { /* Storage disabled in this browser. */ }
}

async function openProfile(profile: SavedName, create = false): Promise<PupilProfile> {
  const { key, name } = profile
  if (!profile.online) return { id: 'device-' + key, name, client: null }

  const client = pupilClient(key)
  const { data, error } = create
    ? await client.auth.signInAnonymously({ options: { data: { name } } })
    : await client.auth.getSession()
  const pupil = data.session?.user
  if (error || !pupil?.is_anonymous) {
    throw new Error('Не удалось открыть школьный профиль. Проверь соединение или выбери другое имя.')
  }
  return { id: pupil.id, name, client }
}

export async function restoreSelection() {
  const key = sessionStorage.getItem(currentKey)
  const saved = key && savedNames().find(profile => profile.key === key)
  return saved ? openProfile(saved) : null
}

export async function selectName(value: string) {
  const name = value.normalize('NFC').trim().replace(/\s+/g, ' ')
  if (!name || name.length > 32 || !/\p{L}/u.test(name) || name.includes('@')) {
    throw new Error('Введи имя или ник с буквами, до 32 символов.')
  }
  const names = savedNames()
  const saved = names.find(profile => profile.name.toLowerCase() === name.toLowerCase())
  const profile = saved ?? { key: crypto.randomUUID(), name, online }
  const pupil = await openProfile(profile, !saved)
  localStorage.setItem(namesKey, JSON.stringify([profile, ...savedNames().filter(item => item.key !== profile.key)]))
  sessionStorage.setItem(currentKey, profile.key)
  return pupil
}
