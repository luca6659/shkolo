import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useSchool } from '../SchoolContext'
import { stories, type Story } from '../stories'
import StoryCover from './StoryCover'
import './Stories.css'

const questionCount = stories.reduce((n, story) => n + story.questions.length, 0)
type Marks = Partial<Record<Story['id'], number>>

// Each mark counts reviewed questions, or a single read for a passage without questions.
// Free-form answers stay in memory while the reader is open.
function savedMarks(key: string): Marks {
  const marks: Marks = {}
  try {
    const raw = JSON.parse(localStorage.getItem(key) ?? '{}')
    for (const story of stories) {
      const count = raw?.[story.id]
      if (Number.isInteger(count) && count > 0 && count <= steps(story)) marks[story.id] = count
    }
  } catch { /* Storage may be unavailable. Reading still works. */ }
  return marks
}

function steps(story: Story) {
  return story.questions.length || 1
}

function status(story: Story, mark: number) {
  if (mark === steps(story)) return 'Прочитано'
  if (mark) return `Продолжить с вопроса ${mark + 1}`
  const n = story.questions.length
  if (!n) return 'Только чтение'
  return n + (n === 2 ? ' вопроса' : ' вопросов')
}

type ReaderProps = {
  story: Story
  mark: number
  onReview: (count: number) => void
  onFinish: () => void
}

function Reader({ story, mark, onReview, onFinish }: ReaderProps) {
  const [index, setIndex] = useState(() => mark < steps(story) ? mark : 0)
  const [shown, setShown] = useState(false)
  const [answers, setAnswers] = useState<string[]>([])
  const heading = useRef<HTMLHeadingElement>(null)
  const actions = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (shown) actions.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [shown])
  const question = story.questions[index]
  const last = index === story.questions.length - 1
  const evidence = shown && question ? question.evidence.map(i => story.sentences[i]) : []

  function move(to: number) {
    setShown(false)
    setIndex(to)
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true })
      heading.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    })
  }

  return <div className={'story-reading' + (question ? '' : ' story-only')}>
    <article className="story-sheet">
      <StoryCover id={story.id} />
      <div className="story-text">
        <h1 id="story-title" tabIndex={-1} lang="en">{story.title}</h1>
        <p lang="en">{story.sentences.map((sentence, i) =>
          <span key={i}>{i !== 0 && ' '}{evidence.includes(sentence) ? <mark>{sentence}</mark> : sentence}</span>
        )}</p>
        {story.original && <details className="story-source">
          <summary><BookOpen size={17} /> Исходный текст <ChevronDown size={18} /></summary>
          <p lang="en">{story.original}</p>
        </details>}
        {!question && <button className="primary-button" onClick={() => { onReview(1); onFinish() }}>
          <Check size={18} /> Прочитано
        </button>}
      </div>
    </article>
    {question && <section className="story-question" aria-label="Вопросы по тексту">
      <div className="story-counter">
        <span>Вопрос {index + 1} из {story.questions.length}</span>
        <div aria-hidden="true">{story.questions.map((q, i) =>
          <i key={q.prompt} data-state={i === index ? 'current' : i < mark ? 'done' : undefined} />)}</div>
      </div>
      <h2 ref={heading} id="story-prompt" lang="en" tabIndex={-1}>{question.prompt}</h2>
      <label htmlFor="story-answer">Ответь вслух или напиши по-английски.</label>
      <textarea id="story-answer" lang="en" rows={3} maxLength={800} aria-labelledby="story-prompt"
        placeholder="Your answer…" value={answers[index] ?? ''}
        onChange={e => {
          const next = [...answers]
          next[index] = e.target.value
          setAnswers(next)
        }} />
      <div aria-live="polite">
        {shown && <div className="story-reference">
          <b><BookOpen size={16} /> Из рассказа</b>
          <blockquote lang="en">{evidence.join(' ')}</blockquote>
          {question.note && <p>{question.note}</p>}
        </div>}
      </div>
      <div className="story-actions" ref={actions}>
        {index > 0 && <button className="icon-button" aria-label="Предыдущий вопрос" onClick={() => move(index - 1)}>
          <ChevronLeft />
        </button>}
        {!shown ? <button className="primary-button" onClick={() => setShown(true)}>
          Свериться с текстом
        </button> : <button className="primary-button" onClick={() => {
          onReview(index + 1)
          if (last) onFinish()
          else move(index + 1)
        }}>
          {last ? 'Завершить' : 'Дальше'} {last ? <Check size={18} /> : <ArrowRight size={18} />}
        </button>}
      </div>
    </section>}
  </div>
}

function Library({ onClose }: { onClose: () => void }) {
  const { self } = useSchool()
  const key = 'shkolo-reading-v1-' + self.id
  const [marks, setMarks] = useState(() => savedMarks(key))
  const [storageError, setStorageError] = useState(false)
  const [active, setActive] = useState<Story | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const completed = stories.filter(story => marks[story.id] === steps(story)).length

  useEffect(() => {
    const panel = dialog.current!
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.showModal()
    return () => {
      panel.close()
      document.body.style.overflow = overflow
    }
  }, [])

  useEffect(() => {
    dialog.current?.scrollTo({ top: 0, behavior: 'instant' })
    dialog.current?.querySelector('h1')?.focus({ preventScroll: true })
  }, [active])

  function save(story: Story, count: number) {
    if (count <= (marks[story.id] ?? 0)) return
    const next = { ...marks, [story.id]: count }
    setMarks(next)
    try { localStorage.setItem(key, JSON.stringify(next)) }
    catch { setStorageError(true) }
  }

  return <dialog className="stories" aria-labelledby="story-title" ref={dialog} onCancel={onClose}>
    <header className="story-bar">
      {active ? <button onClick={() => setActive(null)}><ArrowLeft size={19} /> Все истории</button>
        : <span><BookOpen size={19} /> Прочитано {completed} из {stories.length}</span>}
      <button className="icon-button" onClick={onClose} aria-label="Закрыть истории"><X /></button>
    </header>
    {storageError && <p role="alert">Браузер не смог сохранить прогресс чтения.</p>}
    {active ? <Reader story={active} mark={marks[active.id] ?? 0} onReview={count => save(active, count)}
      onFinish={() => setActive(null)} /> :
      <section className="story-library">
        <h1 id="story-title" tabIndex={-1}>Истории на английском</h1>
        <p>Выбери рассказ. Ответы на вопросы можно сверить с текстом.</p>
        <div className="story-shelf">
          {stories.map(story => {
            const mark = marks[story.id] ?? 0
            return <button key={story.id} onClick={() => setActive(story)}>
              <StoryCover id={story.id} />
              <span className="story-caption">
                <span><b lang="en">{story.title}</b><small>{status(story, mark)}</small></span>
                {mark === steps(story) ? <Check size={22} /> : <ChevronRight size={22} />}
              </span>
            </button>
          })}
        </div>
      </section>}
  </dialog>
}

export default function Stories() {
  const [open, setOpen] = useState(false)
  return <>
    <button className="stories-launch" onClick={() => setOpen(true)} aria-haspopup="dialog">
      <StoryCover id="paper" />
      <span className="story-caption">
        <span><b>Истории</b><small>{stories.length} рассказа · {questionCount} вопросов</small></span>
        <ChevronRight size={22} />
      </span>
    </button>
    {open && <Library onClose={() => setOpen(false)} />}
  </>
}
