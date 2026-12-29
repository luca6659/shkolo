import { useState } from 'react'
import { BookOpen, ChevronDown, Headphones, Languages, LockKeyhole, MessageCircle, Mic2, Play, RotateCcw, Volume2 } from 'lucide-react'
import { lessons } from '../lessons'
import { useSchool } from '../SchoolContext'
import { subjects } from '../data'
import { useApp } from '../AppContext'
import { PageHeading, Progress } from '../components/UI'
import PictureMatch from '../components/PictureMatch'
import Stories from '../components/Stories'

const icons: Record<string, typeof Languages> = {
  speaking: MessageCircle, listening: Headphones, words: BookOpen,
  grammar: Languages, reading: BookOpen, pronunciation: Mic2,
}

export default function SubjectsPage() {
  const { setSubjectId, subject, startLesson, showToast } = useApp()
  const { completedLessons } = useSchool()
  const [expanded, setExpanded] = useState(subject.id)
  const upcoming = lessons.find(lesson => !completedLessons.includes(lesson.id))

  return (
    <div className="page-container skills-page">
      <PageHeading
        title="Твой английский"
        text="Выбери навык, чтобы открыть список уроков. Пройденные уроки можно повторить."
      />
      <div className="practice-links"><PictureMatch /><Stories /></div>
      <div className="subjects-grid">
        {subjects.map((subject) => {
          const relevantLessons = lessons.filter(l => subject.lessonIds.includes(l.id))
          const done = relevantLessons.filter(l => completedLessons.includes(l.id)).length
          const percent = Math.round(100 * done / relevantLessons.length)
          const Icon = icons[subject.id] ?? Volume2
          const isExpanded = expanded === subject.id
          return (
            <article className={`subject-card ${isExpanded ? 'subject-expanded' : ''}`} key={subject.id} style={{ '--subject': subject.color, '--subject-soft': subject.soft } as React.CSSProperties}>
              <div className="subject-main">
                <span className="subject-icon"><Icon size={29} strokeWidth={2.2} /></span>
                <div className="subject-copy"><h2>{subject.name}</h2><p>{subject.description}</p></div>
                <span className="subject-percent">{percent}%</span>
              </div>
              <Progress value={percent} color={subject.id === 'listening' ? 'blue' : 'green'} />
              <div className="subject-meta"><span>Пройдено {done} из {relevantLessons.length}</span><button onClick={() => setExpanded(isExpanded ? '' : subject.id)} aria-expanded={isExpanded}>{isExpanded ? 'Скрыть' : 'Темы'}<ChevronDown size={16} /></button></div>
              {isExpanded && (
                <div className="topic-list">
                  {relevantLessons.map(lesson => {
                    const passed = completedLessons.includes(lesson.id)
                    const locked = !passed && lesson.id !== upcoming?.id
                    return <button key={lesson.id} className="topic-lesson" onClick={() => {
                      if (locked) return showToast('Урок пока закрыт', 'Сначала пройди ' + upcoming?.title)
                      setSubjectId(subject.id)
                      startLesson(lesson.id)
                    }}>
                      {passed ? <RotateCcw size={16} /> : locked ? <LockKeyhole size={16} /> : <Play size={16} />}
                      <b lang="en">{lesson.title}</b>
                      <small>{passed ? 'Повторить' : locked ? 'Закрыто' : 'Начать'}</small>
                    </button>
                  })}
                </div>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
