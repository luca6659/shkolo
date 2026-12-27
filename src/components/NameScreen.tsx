import { useState } from 'react'
import { ArrowRight, ChevronRight, UserRound } from 'lucide-react'
import { useApp } from '../AppContext'
import { Avatar } from './UI'

export default function NameScreen() {
  const { profiles, chooseName } = useApp()
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const name = input.trim().replace(/\s+/g, ' ')
  const returning = profiles.length > 0

  async function start(value: string) {
    if (!value || busy) return
    setBusy(true)
    setError('')
    const problem = await chooseName(value)
    if (problem) {
      setError(problem)
      setBusy(false)
    }
  }

  return <main className="name-screen">
    <section className="name-story">
      <div className="brand"><span className="brand-wordmark">школо<span>!</span><small>english, но по кайфу</small></span></div>
      <div className="name-greeting" lang="en">
        <p>{returning ? 'Welcome back!' : 'Hi there!'}</p>
        <img src="/mascot.svg" alt="" />
      </div>
    </section>
    <section className="name-panel">
      <div className="name-picker">
        <h1>{returning ? 'Выбери своё имя' : 'Как тебя зовут?'}</h1>
        {returning && <div className="name-list" aria-label="Имена в этом браузере">
          {profiles.map(profile => <button key={profile.key} disabled={busy} onClick={() => start(profile.name)}>
            <Avatar text={profile.name.slice(0, 2).toUpperCase()} />
            <b>{profile.name}</b><ChevronRight size={21} />
          </button>)}
        </div>}
        <form onSubmit={event => { event.preventDefault(); void start(name) }}>
          <label htmlFor="pupil-name">{returning ? 'Или введи новое имя' : 'Твоё имя'}</label>
          <div className="name-field">
            <UserRound size={21} aria-hidden="true" />
            <input id="pupil-name" value={input} placeholder="Введи имя" required maxLength={32}
              autoComplete="off" autoCapitalize="words" enterKeyHint="go" disabled={busy}
              onChange={event => { setInput(event.target.value); setError('') }} />
          </div>
          {error && <p role="alert">{error}</p>}
          <button className="primary-button" disabled={!name || busy}>
            {busy ? 'Секунду…' : 'Начать'} <ArrowRight size={20} />
          </button>
        </form>
        <p className="name-note">В этом браузере любой сможет выбрать твоё имя и продолжить занятия.</p>
      </div>
    </section>
  </main>
}
