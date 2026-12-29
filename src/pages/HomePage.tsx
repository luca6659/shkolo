import { useRef, useState, type PointerEvent } from 'react'
import { ArrowUpRight, BookOpen, Check, ChevronRight, Flame, LockKeyhole, Play, RotateCcw, Users, Zap } from 'lucide-react'
import { lessons } from '../lessons'
import { useApp } from '../AppContext'
import { schoolDate, useSchool } from '../SchoolContext'
import { Progress } from '../components/UI'
import PictureMatch from '../components/PictureMatch'
import Stories from '../components/Stories'

function DraggableSticker({ text, className, onClick }: { text: string; className: string; onClick: () => void }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null)
  const start = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y }
  }
  const move = (event: PointerEvent<HTMLButtonElement>) => {
    if (!drag.current) return
    setOffset({ x: drag.current.ox + event.clientX - drag.current.x, y: drag.current.oy + event.clientY - drag.current.y })
  }
  return <button className={`hero-sticker ${className}`} style={{ transform: `translate(${offset.x}px, ${offset.y}px) rotate(var(--sticker-rotate))` }} onPointerDown={start} onPointerMove={move} onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }} onClick={onClick} aria-label={`${text}. Стикер можно перетаскивать`}>{text}</button>
}

function Activity() {
  const { setPage } = useApp()
  const { days, streak, stratum } = useSchool()
  const week = Array.from({ length: 7 }, (_, i) => schoolDate(i - 6))
  const today = days.find(day => day.day === week[6])
  const count = today?.lessons ?? 0
  const xp = today?.xp ?? 0
  const dayUnit = new Intl.PluralRules('ru').select(streak)

  return <aside className="study-activity">
    <section className="study-panel">
      <div className="study-heading">
        <h2>Моя неделя</h2>
        <button onClick={() => setPage('profile')} aria-label="Мой прогресс в профиле"><ArrowUpRight size={20} /></button>
      </div>
      <div className="study-streak">
        <span><Flame size={26} strokeWidth={2.4} /></span>
        <strong>{streak}</strong> {dayUnit === 'one' ? 'день' : dayUnit === 'few' ? 'дня' : 'дней'} подряд
      </div>
      <div className="study-week">
        {week.map(day => {
          const date = new Date(day + 'T12:00:00Z')
          const done = days.some(d => d.day === day && d.lessons > 0)
          return <time key={day} dateTime={day} aria-current={day === week[6] ? 'date' : undefined}
            aria-label={date.toLocaleDateString('ru', { dateStyle: 'long' }) + (done ? ', есть занятия' : ', без занятий')}>
            {date.toLocaleDateString('ru', { weekday: 'short' })}
            <span className={done ? 'studied' : ''}>{done ? <Check size={16} /> : date.getUTCDate()}</span>
          </time>
        })}
      </div>
    </section>

    <section className="study-panel">
      <h2>Цели на сегодня</h2>
      <div className="study-goal"><BookOpen size={19} />Уроки <b>{count} / 3</b></div>
      <Progress value={Math.min(count, 3) * 100 / 3} />
      <div className="study-goal"><Zap size={19} />Опыт <b>{xp} / 40 XP</b></div>
      <Progress value={Math.min(xp, 40) * 2.5} color="yellow" />
    </section>

    <button className="study-group" onClick={() => setPage('class')}>
      <span><Users size={23} /></span>
      <span><b>{stratum ? 'Страта ' + stratum : 'Моя страта'}</b><small>Группа и задания</small></span>
      <ChevronRight size={20} />
    </button>
  </aside>
}

export default function HomePage() {
  const { startLesson, setPage, showToast } = useApp()
  const { completedLessons } = useSchool()
  const upcoming = lessons.find(lesson => !completedLessons.includes(lesson.id))
  const next = upcoming ?? lessons[lessons.length - 1]
  const done = lessons.filter(lesson => completedLessons.includes(lesson.id)).length

  return <div className="study-layout">
    <section className="study-main">
      <div className="study-hero">
        <div className="study-hero-copy">
          <button className="study-kicker" onClick={() => setPage('subjects')}>
            English <ChevronRight size={14} /> Урок {next.id} из {lessons.length}
          </button>
          <h1 lang="en">{next.title}</h1>
          <p>{next.subtitle}</p>
          <button className="primary-button study-start" onClick={() => startLesson(next.id)}>
            {upcoming ? <Play size={17} fill="currentColor" /> : <RotateCcw size={17} />}
            {!upcoming ? 'Повторить урок' : done ? 'Продолжить' : 'Начать урок'}
          </button>
        </div>
        <div className="study-mascot">
          <img src="/mascot.svg" alt="" />
          <DraggableSticker text="SPEAK UP!" className="sticker-two" onClick={() => showToast('Speak up!', 'Громче, смелее и без страха ошибиться')} />
        </div>
      </div>
      <div className="practice-links"><PictureMatch /><Stories /></div>
      <section className="course-map" aria-label="Карта уроков английского">
        <div className="study-heading">
          <h2>Карта уроков</h2>
          <span>Пройдено {done} из {lessons.length}</span>
        </div>
        <Progress value={100 * done / lessons.length} />
        <ol>
          {lessons.map(lesson => {
            const passed = completedLessons.includes(lesson.id)
            const current = lesson.id === upcoming?.id
            const locked = !passed && !current
            return <li key={lesson.id}>
              <button data-state={passed ? 'passed' : current ? 'current' : 'locked'}
                aria-current={current ? 'step' : undefined}
                aria-label={lesson.title + (passed ? ', пройдено, повторить' : current ? ', доступно' : ', закрыто')}
                onClick={() => locked ? showToast('Урок пока закрыт', 'Сначала пройди ' + next.title) : startLesson(lesson.id)}>
                <span className="course-number">{passed ? <Check size={21} /> : lesson.id}</span>
                <span><b lang="en">{lesson.title}</b><small>{lesson.subtitle}</small></span>
                {locked ? <LockKeyhole size={18} /> : passed ? <RotateCcw size={18} /> : <Play size={18} fill="currentColor" />}
              </button>
            </li>
          })}
        </ol>
      </section>
    </section>
    <Activity />
  </div>
}
