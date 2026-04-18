import { useEffect, useMemo, useRef } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { formatCategoryLabel } from '../data/categoryLabels'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { QuizHistoryEntry, QuizSessionState, ResultsRouteState } from '../types'

const SESSION_KEY = 'passcivic_session'
const HISTORY_KEY = 'passcivic_history'

function getResultTone(percentage: number) {
  if (percentage >= 80) {
    return 'success'
  }
  if (percentage >= 60) {
    return 'warning'
  }
  return 'danger'
}

export function ResultsPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const routeState = location.state as ResultsRouteState | null
  const { value: history, setValue: setHistory } = useLocalStorage<QuizHistoryEntry[]>(HISTORY_KEY, [])
  const { removeValue: clearSavedSession } = useLocalStorage<QuizSessionState | null>(SESSION_KEY, null)
  const hasStoredResult = useRef(false)

  if (!routeState?.questions?.length || !routeState.answers?.length) {
    return <Navigate to="/" replace />
  }

  const score = routeState.questions.reduce((total, question, index) => {
    return total + (routeState.answers[index] === question.correctAnswer ? 1 : 0)
  }, 0)

  const percentage = Math.round((score / routeState.questions.length) * 100)
  const durationMs = Math.max(0, Date.now() - new Date(routeState.startedAt).getTime())
  const tone = getResultTone(percentage)

  const wrongQuestions = useMemo(
    () =>
      routeState.questions.filter(
        (question, index) => routeState.answers[index] !== question.correctAnswer
      ),
    [routeState.answers, routeState.questions]
  )

  useEffect(() => {
    if (hasStoredResult.current) {
      return
    }

    hasStoredResult.current = true
    clearSavedSession()
    const entry: QuizHistoryEntry = {
      date: new Date().toISOString(),
      score,
      total: routeState.questions.length,
      durationMs
    }
    setHistory([entry, ...history].slice(0, 20))
  }, [clearSavedSession, durationMs, history, routeState.questions.length, score, setHistory])

  const replayMistakes = () => {
    if (!wrongQuestions.length) {
      return
    }

    const shuffled = [...wrongQuestions].sort(() => Math.random() - 0.5)
    navigate('/quiz', {
      state: {
        questions: shuffled,
        sessionLength: shuffled.length,
        startedAt: new Date().toISOString()
      }
    })
  }

  return (
    <main className="page-shell">
      <section className={`card score-card tone-${tone}`}>
        <p className="eyebrow">Resultat</p>
        <h1>{score} / {routeState.questions.length}</h1>
        <p className="score-copy">
          {percentage}% de bonnes reponses en {Math.max(1, Math.round(durationMs / 60000))} minute(s).
        </p>
        <p className="status-pill">
          {percentage >= 80 ? 'Niveau de reussite atteint' : 'Continuez a vous entrainer'}
        </p>
        <div className="cta-grid">
          <button type="button" className="primary-button" onClick={() => navigate('/')}>
            Recommencer
          </button>
          {wrongQuestions.length > 0 ? (
            <button type="button" className="secondary-button" onClick={replayMistakes}>
              Rejouer les erreurs
            </button>
          ) : null}
        </div>
      </section>

      <section className="card review-card">
        <div className="section-heading">
          <h2>Corrige detaille</h2>
          <span>{wrongQuestions.length} erreur(s)</span>
        </div>
        <div className="review-list">
          {routeState.questions.map((question, index) => {
            const userAnswer = routeState.answers[index]
            const isCorrect = userAnswer === question.correctAnswer

            return (
              <article key={question.id} className={`review-item${isCorrect ? ' is-correct' : ' is-wrong'}`}>
                <div className="review-header">
                  <span className={`review-mark${isCorrect ? ' success' : ' danger'}`}>
                    {isCorrect ? '✓' : '✗'}
                  </span>
                  <div>
                    <h3>{question.question}</h3>
                    <p className="review-category">{formatCategoryLabel(question.category)}</p>
                  </div>
                </div>
                <p>
                  Votre reponse :
                  <strong>
                    {' '}
                    {userAnswer === null ? 'Aucune reponse' : question.options[userAnswer]}
                  </strong>
                </p>
                <p>
                  Bonne reponse :
                  <strong> {question.options[question.correctAnswer]}</strong>
                </p>
                <p className="review-explanation">{question.explanation}</p>
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}
