import type { Snapshot } from '../SchoolContext'
import { shopItems } from '../data'
import { lessons } from '../lessons'

type User = { id: string; name: string }
type Journal = {
  results: { attempt: string; lesson: number; score: number; finished: string }[]
  purchases: { item: string; currency: 'coins' | 'gems'; price: number }[]
}

const dayInMoscow = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Moscow' })
const storageKey = (user: User) => 'shkolo-progress-v1-' + user.id

function load(user: User): Journal {
  const raw = localStorage.getItem(storageKey(user))
  return raw ? JSON.parse(raw) : { results: [], purchases: [] }
}

function snapshot({ id, name }: User, { results, purchases }: Journal): Snapshot {
  const days = new Map<string, Snapshot['days'][number]>()
  const balance = { coins: 0, gems: 0 }
  let xp = 0
  for (const { score, finished } of results) {
    const day = dayInMoscow.format(new Date(finished))
    const entry = days.get(day) ?? { day, lessons: 0, xp: 0 }
    entry.lessons++
    entry.xp += score * 10
    days.set(day, entry)
    xp += score * 10
    balance.coins += score * 5
    if (score === 6) balance.gems++
  }
  for (const { currency, price } of purchases) balance[currency] -= price
  return {
    isAdmin: false, stratum: null, homework: [],
    roster: [{ id, name, stratum: null, xp, completed: results.length, lastLesson: results.at(-1)?.finished ?? null }],
    completedLessons: [...new Set(results.map(result => result.lesson))],
    owned: purchases.map(purchase => purchase.item),
    coins: balance.coins, gems: balance.gems,
    days: [...days.values()].sort((a, b) => b.day.localeCompare(a.day)),
  }
}

export function readDeviceProgress(user: User): Snapshot {
  return snapshot(user, load(user))
}

export function saveDeviceAction(user: User, method: string, params: Record<string, unknown>): void {
  const journal = load(user)
  if (method === 'school_finish') {
    const { p_attempt: attempt, p_answers: answers } = params
    if (typeof attempt !== 'string' || !attempt) throw new Error('Не удалось определить попытку.')
    if (journal.results.some(result => result.attempt === attempt)) return
    const lesson = lessons.find(item => item.id === params.p_lesson)
    if (!lesson) throw new Error('Урок не найден.')
    if (lessons.some(item => item.id < lesson.id && !journal.results.some(result => result.lesson === item.id))) {
      throw new Error('Сначала пройди предыдущие уроки.')
    }
    if (!Array.isArray(answers) || answers.length !== lesson.questions.length) throw new Error('Заверши все задания.')
    const score = lesson.questions.filter(({ kind, answer }, index) =>
      answers[index] === (kind === 'pairs' ? answer.split(';').sort().join(';') : answer)
    ).length
    if (score < 2) throw new Error('Попробуй пройти урок ещё раз.')
    journal.results.push({ attempt, lesson: lesson.id, score, finished: new Date().toISOString() })
  } else if (method === 'school_buy') {
    const item = shopItems.find(product => product.id === params.p_item)
    if (!item) throw new Error('Товар не найден.')
    if (journal.purchases.some(purchase => purchase.item === item.id)) return
    if (snapshot(user, journal)[item.currency] < item.price) throw new Error('Не хватает валюты.')
    journal.purchases.push({ item: item.id, currency: item.currency, price: item.price })
  } else {
    throw new Error('Действие недоступно на этом устройстве.')
  }
  try {
    localStorage.setItem(storageKey(user), JSON.stringify(journal))
  } catch {
    throw new Error('Не удалось сохранить прогресс. Проверь свободное место в браузере.')
  }
}
