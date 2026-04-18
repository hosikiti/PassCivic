import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { categoryLabels } from '../data/categoryLabels'
import { officialQuestionCount } from '../data/officialQuestions'
import { buildSessionQuestions, questionBank } from '../data/questions'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { QuizHistoryEntry, QuizSessionState } from '../types'

const SESSION_KEY = 'passcivic_session'
const HISTORY_KEY = 'passcivic_history'

const sessionLengths = [5, 10, 20, 40]

interface HomePageProps {
  offlineReady: boolean
}

function formatHistoryDate(value: string) {
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(value))
}

export function HomePage({ offlineReady }: HomePageProps) {
  const navigate = useNavigate()
  const { value: history } = useLocalStorage<QuizHistoryEntry[]>(HISTORY_KEY, [])
  const { value: savedSession } = useLocalStorage<QuizSessionState | null>(SESSION_KEY, null)

  const recentHistory = useMemo(() => history.slice(0, 3), [history])
  const totalPreparationQuestions = questionBank.length

  const startQuiz = (count: number) => {
    const questions = buildSessionQuestions(count)
    navigate('/quiz', {
      state: {
        questions,
        sessionLength: count,
        startedAt: new Date().toISOString()
      }
    })
  }

  return (
    <main className="page-shell">
      <section className="hero card">
        <div className="flag-line" aria-hidden="true" />
        <p className="eyebrow">Preparation a l examen civique 2026</p>
        <h1>PassCivic</h1>
        <p className="hero-copy">
          Entrainez-vous a repondre aux questions de l examen civique francais en
          conditions reelles, meme hors ligne apres un premier chargement.
        </p>
        <div className="hero-stats">
          <span>{totalPreparationQuestions} questions au total</span>
          <span>{officialQuestionCount} questions officielles integrees au quiz</span>
          <span>40 questions</span>
          <span>45 minutes</span>
          <span>32 bonnes reponses pour reussir</span>
        </div>
        <div className="cta-grid">
          {sessionLengths.map((length) => (
            <button key={length} type="button" className="primary-button" onClick={() => startQuiz(length)}>
              {length} questions
            </button>
          ))}
        </div>
        <div className="offline-hint">
          {offlineReady
            ? 'Disponible hors ligne apres chargement'
            : 'Le mode hors ligne sera actif apres le premier chargement complet'}
        </div>
        {savedSession ? (
          <p className="resume-copy">
            Une session de {savedSession.questions?.length ?? savedSession.questionIds.length} questions est en attente. Ouvrez le quiz pour la reprendre.
          </p>
        ) : null}
      </section>

      <section className="card">
        <div className="section-heading">
          <h2>Questions officielles</h2>
          <span>{officialQuestionCount} questions</span>
        </div>
        <p className="official-note">
          Les formulations officielles du ministere sont maintenant utilisees
          dans le quiz avec des choix de reponse recherches et rediges selon nos
          criteres de naturalisation.
        </p>
        <button type="button" className="secondary-button" onClick={() => navigate('/official')}>
          Voir la liste officielle
        </button>
      </section>

      <section className="card">
        <div className="section-heading">
          <h2>Themes du quiz</h2>
          <span>{questionBank.length} questions disponibles</span>
        </div>
        <div className="legend-grid">
          {Object.entries(categoryLabels).map(([key, label]) => (
            <div key={key} className="legend-item">
              <span className={`legend-dot badge-${key}`} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="section-heading">
          <h2>Vos resultats recents</h2>
          <span>{history.length} session{history.length > 1 ? 's' : ''}</span>
        </div>
        {recentHistory.length === 0 ? (
          <p className="empty-state">Aucune session terminee pour le moment.</p>
        ) : (
          <div className="history-list">
            {recentHistory.map((entry) => {
              const percent = Math.round((entry.score / entry.total) * 100)
              return (
                <article key={`${entry.date}-${entry.score}-${entry.total}`} className="history-item">
                  <div>
                    <strong>{entry.score} / {entry.total}</strong>
                    <p>{percent}% de bonnes reponses</p>
                  </div>
                  <div className="history-meta">
                    <span>{formatHistoryDate(entry.date)}</span>
                    <span>{Math.round(entry.durationMs / 60000)} min</span>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}
