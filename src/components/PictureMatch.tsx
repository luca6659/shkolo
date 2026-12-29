import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, BookOpen, Check, ChevronRight, RotateCcw, X } from 'lucide-react'
import { pictureRounds, type PictureCard } from '../pictureMatch'
import { Progress } from './UI'
import './PictureMatch.css'

const cards = pictureRounds.flat()
const total = cards.length
const pairLabel = ({ one: 'пара', few: 'пары', many: 'пар' } as Record<string, string>)[new Intl.PluralRules('ru').select(total)]
const colours = ['#268567', '#9962cf', '#cf7614']

function Picture({ card }: { card: PictureCard }) {
  const column = card.tile % 4
  const row = Math.floor(card.tile / 4)
  return <span className="match-photo" aria-hidden="true">
    <img src={card.sheet} alt="" draggable={false} style={{ left: -100 * column + '%', top: -100 * row + '%' }} />
  </span>
}

function shuffle(cards: PictureCard[]) {
  const result = [...cards]
  for (let end = result.length - 1; end > 0; end--) {
    const other = Math.floor(Math.random() * (end + 1))
    const last = result[end]
    result[end] = result[other]
    result[other] = last
  }
  return result
}

type Selection = { side: 'picture' | 'text'; card: PictureCard }
type RoundProps = { cards: PictureCard[]; last: boolean; onContinue: (mistakes: number) => void }

function Round({ cards, last, onContinue }: RoundProps) {
  const grid = useRef<HTMLDivElement>(null)
  const [centres, setCentres] = useState<number[]>([])
  // Long captions wrap differently on each screen. Connect the actual row centres.
  useLayoutEffect(() => {
    const board = grid.current!
    const photos = [...board.querySelectorAll<HTMLButtonElement>('.match-picture')]
    const measure = () => {
      if (board.offsetHeight) {
        setCentres(photos.map(photo => 100 * (photo.offsetTop + photo.offsetHeight / 2) / board.offsetHeight))
      }
    }
    const observer = new ResizeObserver(measure)
    photos.forEach(photo => observer.observe(photo))
    observer.observe(board)
    return () => observer.disconnect()
  }, [])
  const [pictures] = useState(() => shuffle(cards))
  const [texts] = useState(() => {
    const order = shuffle(cards)
    if (order.every((card, index) => card === pictures[index])) order.push(order.shift()!)
    return order
  })
  const [selected, setSelected] = useState<Selection | null>(null)
  const [pairs, setPairs] = useState(new Map<PictureCard, PictureCard>())
  const [locked, setLocked] = useState(new Set<PictureCard>())
  const [mistakes, setMistakes] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const solved = locked.size === cards.length

  function choose(side: Selection['side'], card: PictureCard) {
    if (!selected || selected.side === side) {
      setSelected(selected?.card === card ? null : { side, card })
      return
    }
    const picture = side === 'picture' ? card : selected.card
    const text = side === 'text' ? card : selected.card
    const next = new Map(pairs)
    for (const [other, paired] of pairs) {
      if (paired === text) next.delete(other)
    }
    if (pairs.get(picture) === text) next.delete(picture)
    else next.set(picture, text)
    setPairs(next)
    setSelected(null)
  }

  function submit() {
    if (solved) return onContinue(mistakes ?? 0)
    if (checked) {
      setPairs(new Map([...pairs].filter(([picture]) => locked.has(picture))))
      setChecked(false)
      return
    }
    const correct = new Set(pictures.filter(card => pairs.get(card) === card))
    setMistakes(mistakes ?? cards.length - correct.size)
    setSelected(null)
    setLocked(correct)
    setChecked(true)
  }

  function renderCard(card: PictureCard, side: Selection['side'], index: number) {
    const photo = side === 'picture'
    const partner = photo ? pairs.get(card) : pictures.find(picture => pairs.get(picture) === card)
    const active = selected?.side === side && selected.card === card
    const correct = locked.has(card)
    const number = photo ? index : pictures.indexOf(partner ?? card)
    const status = correct ? 'correct' : checked ? 'wrong' : active ? 'selected' : partner ? 'paired' : ''
    const label = photo ? (correct ? card.alt + ' · ' + card.word : card.alt) : card.description
    const feedback = correct ? 'верно' : checked ? 'ошибка' : ''
    return <button key={card.word} type="button" className={'match-card match-' + side}
      data-status={status} aria-pressed={active} disabled={checked || correct}
      aria-label={[label, partner && 'пара ' + (number + 1), feedback].filter(Boolean).join(' · ')}
      style={{ gridRow: index + 1, borderColor: status === 'paired' ? colours[number] : undefined }}
      onClick={() => choose(side, card)}>
      {photo ? <Picture card={card} /> : <span lang="en">{card.description}</span>}
      {photo && correct && <b lang="en">{card.word}</b>}
      {partner && <span className="match-pin" style={{ background: checked && !correct ? '#bc3f43' : colours[number] }}>
        {correct ? <Check size={14} /> : checked ? <X size={14} /> : number + 1}
      </span>}
    </button>
  }

  return <>
    <div className="match-grid" ref={grid}>
      {pictures.map((card, i) => renderCard(card, 'picture', i))}
      <svg className="match-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {pictures.map((card, i) => {
          const partner = pairs.get(card)
          if (!partner || !centres.length) return null
          const y1 = centres[i]
          const y2 = centres[texts.indexOf(partner)]
          return <path key={card.word} d={`M 0 ${y1} C 50 ${y1} 50 ${y2} 100 ${y2}`}
            fill="none" stroke={checked && card !== partner ? '#bc3f43' : colours[i]}
            strokeWidth="3" vectorEffect="non-scaling-stroke" />
        })}
      </svg>
      {texts.map((card, i) => renderCard(card, 'text', i))}
    </div>
    <footer className="match-footer">
      <p role="status">{solved ? 'Все пары верны!' : checked ? 'Исправь пары с крестиком.' :
        selected ? (selected.side === 'picture' ? 'Выбери описание' : 'Выбери картинку') : `Соединено пар: ${pairs.size} из ${cards.length}`}</p>
      <button className="primary-button" disabled={pairs.size !== cards.length} onClick={submit}>
        {solved ? (last ? 'Результат' : 'Дальше') : checked ? 'Исправить' : 'Проверить'} <ArrowRight size={18} />
      </button>
    </footer>
  </>
}

function Captions() {
  const [original, setOriginal] = useState(true)
  return <section className="match-captions">
    <h1 id="match-title" tabIndex={-1}>Тексты к картинкам</h1>
    <div className="caption-switch" role="group" aria-label="Версия текста">
      <button aria-pressed={original} onClick={() => setOriginal(true)}>Оригиналы</button>
      <button aria-pressed={!original} onClick={() => setOriginal(false)}>В тренировке</button>
    </div>
    <p>{original ? 'Сохранили авторское написание. В текстах встречаются ошибки.' : 'Для тренировки исправили английский и убрали прямые подсказки.'}</p>
    {cards.map(card => <article key={card.word}>
      <Picture card={card} />
      <div><h2><span lang="en">{card.word}</span> · {card.alt}</h2>
        <p lang="en">{original ? card.original ?? card.description : card.description}</p>
      </div>
    </article>)}
  </section>
}

type Mode = 'practice' | 'captions'

function Practice({ initialMode, onClose }: { initialMode: Mode; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [mode, setMode] = useState(initialMode)
  const [round, setRound] = useState(0)
  const [errors, setErrors] = useState(0)
  const finished = round === pictureRounds.length

  useEffect(() => {
    const panel = dialog.current!
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.showModal()
    return () => {
      panel.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    dialog.current?.scrollTo(0, 0)
    dialog.current?.querySelector('h1')?.focus({ preventScroll: true })
  }, [round, mode])

  return <dialog ref={dialog} className="match-dialog" data-view={mode} aria-labelledby="match-title" onCancel={onClose}>
    <header className="lesson-header">
      <button className="icon-button" onClick={onClose} aria-label="Закрыть"><X /></button>
      {mode === 'captions' ? <button className="text-button" onClick={() => setMode('practice')}>
        {finished ? 'К результату' : 'К тренировке'} <ArrowRight size={18} />
      </button> : <div className="lesson-progress">
        <Progress value={round * 100 / pictureRounds.length} />
        <span>Раунд {Math.min(round + 1, pictureRounds.length)} / {pictureRounds.length}</span>
      </div>}
    </header>
    {mode === 'captions' ? <Captions /> : finished ? <section className="match-results">
      <img src="/mascot.svg" alt="" />
      <h1 id="match-title" tabIndex={-1}>Все пары собраны!</h1>
      <p>С первой попытки <strong>{total - errors} из {total}</strong></p>
      <button className="primary-button" onClick={onClose}>Готово <Check size={18} /></button>
      <button className="text-button" onClick={() => setMode('captions')}><BookOpen size={17} /> Тексты к картинкам</button>
      <button className="text-button" onClick={() => { setRound(0); setErrors(0) }}><RotateCcw size={17} /> Ещё раз</button>
    </section> : <section className="match-round">
      <h1 id="match-title" tabIndex={-1}>Найди пары</h1>
      <p>Нажми на картинку и подходящее описание.</p>
      <Round key={round} cards={pictureRounds[round]} last={round === pictureRounds.length - 1}
        onContinue={missed => { setErrors(errors + missed); setRound(round + 1) }} />
    </section>}
  </dialog>
}

export default function PictureMatch() {
  const [mode, setMode] = useState<Mode | null>(null)
  return <section className="match-entry" aria-label="Тренировка по картинкам">
    <button className="match-launch" onClick={() => setMode('practice')}>
      <span className="match-preview"><Picture card={pictureRounds[1][0]} /><Picture card={pictureRounds[0][0]} /></span>
      <span><b>Найди пары</b><small>{pictureRounds.length} раундов · {total} {pairLabel}</small></span>
      <span className="match-arrow"><ChevronRight /></span>
    </button>
    <button className="caption-link" onClick={() => setMode('captions')}><BookOpen size={18} />Тексты к картинкам<ChevronRight size={16} /></button>
    {mode && <Practice initialMode={mode} onClose={() => setMode(null)} />}
  </section>
}
