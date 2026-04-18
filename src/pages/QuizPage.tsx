import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ProgressBar } from '../components/ProgressBar'
import { QuestionCard } from '../components/QuestionCard'
import { getQuestionsByIds } from '../data/questions'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { OptionIndex, Question, QuizRouteState, QuizSessionState } from '../types'

const SESSION_KEY = 'passcivic_session'

function questionsMatch(a: Question[], b: string[]) {
  return a.length === b.length && a.every((question, index) => question.id === b[index])
}

export function QuizPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const routeState = location.state as QuizRouteState | null
  const { value: savedSession, setValue: setSavedSession, removeValue: clearSavedSession } =
    useLocalStorage<QuizSessionState | null>(SESSION_KEY, null)
  const initializedRouteSessionRef = useRef<string | null>(null)

  const [questions, setQuestions] = useState<Question[]>(() => routeState?.questions ?? [])
  const [answers, setAnswers] = useState<Array<OptionIndex | null>>(
    () => routeState?.questions.map(() => null) ?? []
  )
  const [currentIndex, setCurrentIndex] = useState(0)
  const [startedAt, setStartedAt] = useState(() => routeState?.startedAt ?? '')
  const [awaitingResumeChoice, setAwaitingResumeChoice] = useState(false)
  const routeSessionKey = routeState?.questions?.length
    ? `${routeState.startedAt}:${routeState.questions.map((question) => question.id).join('|')}`
    : null

  useEffect(() => {
    if (routeState?.questions?.length) {
      if (initializedRouteSessionRef.current === routeSessionKey) {
        return
      }

      initializedRouteSessionRef.current = routeSessionKey
      setQuestions(routeState.questions)
      setAnswers(routeState.questions.map(() => null))
      setCurrentIndex(0)
      setStartedAt(routeState.startedAt)
      setAwaitingResumeChoice(false)
      return
    }

    if (savedSession?.questionIds?.length) {
      setAwaitingResumeChoice(true)
      return
    }

    navigate('/', { replace: true })
  }, [navigate, routeSessionKey, routeState, savedSession])

  useEffect(() => {
    if (!questions.length || awaitingResumeChoice || !startedAt) {
      return
    }

    setSavedSession({
      questionIds: questions.map((question) => question.id),
      questions,
      answers,
      currentIndex,
      startedAt
    })
  }, [answers, awaitingResumeChoice, currentIndex, questions, setSavedSession, startedAt])

  const currentQuestion = questions[currentIndex]
  const selectedAnswer = answers[currentIndex]

  const resumeQuestions = useMemo(
    () => {
      if (savedSession?.questions?.length) {
        return savedSession.questions
      }

      return savedSession?.questionIds ? getQuestionsByIds(savedSession.questionIds) : []
    },
    [savedSession]
  )

  const handleResume = () => {
    if (!savedSession || resumeQuestions.length !== savedSession.questionIds.length) {
      clearSavedSession()
      navigate('/', { replace: true })
      return
    }

    setQuestions(resumeQuestions)
    setAnswers(savedSession.answers)
    setCurrentIndex(savedSession.currentIndex)
    setStartedAt(savedSession.startedAt)
    setAwaitingResumeChoice(false)
  }

  const handleRestart = () => {
    clearSavedSession()
    navigate('/', { replace: true })
  }

  const handleSelectAnswer = (answer: OptionIndex) => {
    if (selectedAnswer !== null) {
      return
    }

    const nextAnswers = [...answers]
    nextAnswers[currentIndex] = answer
    setAnswers(nextAnswers)

    if (currentIndex === questions.length - 1) {
      navigate('/results', {
        state: {
          questions,
          answers: nextAnswers,
          startedAt
        }
      })
      return
    }

    setCurrentIndex((value) => value + 1)
  }

  if (awaitingResumeChoice && savedSession) {
    return (
      <main className="page-shell">
        <section className="card resume-card">
          <p className="eyebrow">Session en cours</p>
          <h1>Reprendre votre progression ?</h1>
          <p>
            Une session de {savedSession.questionIds.length} questions a ete enregistree.
            Vous pouvez la reprendre exactement ou recommencer depuis l accueil.
          </p>
          <div className="cta-grid">
            <button type="button" className="primary-button" onClick={handleResume}>
              Reprendre
            </button>
            <button type="button" className="secondary-button" onClick={handleRestart}>
              Recommencer
            </button>
          </div>
        </section>
      </main>
    )
  }

  if (!currentQuestion) {
    return null
  }

  return (
    <main className="page-shell">
      <ProgressBar current={currentIndex + 1} total={questions.length} />
      <QuestionCard
        question={currentQuestion}
        selectedAnswer={selectedAnswer}
        onSelect={handleSelectAnswer}
      />
    </main>
  )
}
