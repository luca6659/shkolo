import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useApp } from './AppContext'
import { schoolDate, SchoolContext, type Snapshot, type School } from './SchoolContext'
import type { PupilProfile } from './lib/profiles'
import { readDeviceProgress, saveDeviceAction } from './lib/deviceProgress'

export function SchoolProvider({ profile, children }: { profile: PupilProfile; children: ReactNode }) {
  const { id, client } = profile
  const { switchProfile, showToast } = useApp()
  const [data, setData] = useState<Snapshot | null>(null)
  const [error, setError] = useState('')
  const [choice, setChoice] = useState(() => localStorage.getItem('shkolo-avatar-' + id) || '')
  const pending = useRef<AbortController | null>(null)
  const reload = useCallback(async () => {
    pending.current?.abort()
    const request = new AbortController()
    pending.current = request
    try {
      const next: Snapshot = profile.client
        ? (await profile.client.rpc('school_snapshot').abortSignal(request.signal).throwOnError()).data
        : readDeviceProgress(profile)
      if (!next?.roster.some(p => p.id === profile.id)) throw new Error()
      if (!request.signal.aborted) { setData(next); setError('') }
    } catch {
      if (!request.signal.aborted) setError(profile.client
        ? 'Не удалось загрузить данные школы. Проверь подключение и попробуй ещё раз.'
        : 'Не удалось прочитать прогресс в этом браузере.')
    }
  }, [profile])
  useEffect(() => {
    void reload()
    window.addEventListener('focus', reload)
    return () => { pending.current?.abort(); window.removeEventListener('focus', reload) }
  }, [reload])
  const mutate: School['mutate'] = async (method, params) => {
    try {
      if (!client) {
        saveDeviceAction(profile, method, params)
        await reload()
        return true
      }
      const { error } = await client.rpc(method, params)
      if (error) {
        showToast('Не удалось сохранить', error.code === 'P0001' || error.code === '42501' ? error.message : 'Повтори попытку.')
        if (error.code === '42501') await reload()
        return false
      }
      await reload()
      return true
    } catch (error) {
      if (!client) showToast('Не удалось сохранить', error instanceof Error ? error.message : 'Проверь настройки браузера.')
      else showToast('Нет связи со школой', 'Проверь подключение и повтори попытку.')
      return false
    }
  }
  const self = data?.roster.find(p => p.id === id)
  if (!data || !self) return <main className="auth-loading"><span className="brand-wordmark">школо<span>!</span></span>
    {error ? <><p role="alert">{error}</p><button className="primary-button" onClick={reload}>Повторить</button></> : <p>Загружаем профиль…</p>}
    <button className="text-button" onClick={switchProfile}>Выбрать другое имя</button></main>
  let streak = 0
  let offset = data.days[0]?.day === schoolDate() ? 0 : -1
  for (const entry of data.days) {
    if (entry.day !== schoolDate(offset--)) break
    streak++
  }
  const setAvatar = (value: string) => { localStorage.setItem('shkolo-avatar-' + id, value); setChoice(value) }
  return <SchoolContext.Provider value={{ ...data, self, streak, avatar: choice || self.name.slice(0,2).toUpperCase(), setAvatar, mutate, reload }}>
    {error && <div className="school-error" role="alert">{error} <button onClick={reload}>Повторить</button></div>}
    {children}
  </SchoolContext.Provider>
}
