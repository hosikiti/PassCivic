import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { buildSessionQuestions } from '../data/questions'
import {
  officialQuestionCount,
  officialQuestionThemes,
  officialQuestionsSourcePageUrl,
  officialQuestionsSourcePdfUrl
} from '../data/officialQuestions'

export function OfficialQuestionsPage() {
  const navigate = useNavigate()
  const startQuiz = () => {
    navigate('/quiz', {
      state: {
        questions: buildSessionQuestions(40),
        sessionLength: 40,
        startedAt: new Date().toISOString()
      }
    })
  }

  const themeStats = useMemo(
    () =>
      officialQuestionThemes.map((theme, index) => ({
        ...theme,
        start: officialQuestionThemes
          .slice(0, index)
          .reduce((sum, currentTheme) => sum + currentTheme.questions.length, 1)
      })),
    []
  )

  return (
    <main className="page-shell">
      <section className="hero card">
        <div className="flag-line" aria-hidden="true" />
        <p className="eyebrow">Banque officielle</p>
        <h1>258 questions officielles</h1>
        <p className="hero-copy">
          Cette page reprend les 258 formulations officielles publiees par le
          ministere de l Interieur pour l examen civique de naturalisation.
        </p>
        <div className="hero-stats">
          <span>{officialQuestionCount} questions</span>
          <span>5 thematiques</span>
          <span>Integrees au quiz</span>
        </div>
        <p className="official-note">
          Les formulations ci-dessous proviennent de la liste officielle des
          questions de connaissance. Dans le quiz, elles sont proposees avec des
          choix de reponse recherches a partir des sources officielles et de nos
          criteres editoriaux.
        </p>
        <p className="official-note">
          Source :
          {' '}
          <a href={officialQuestionsSourcePageUrl} target="_blank" rel="noreferrer">
            page ministerielle
          </a>
          {' '}
          ·
          {' '}
          <a href={officialQuestionsSourcePdfUrl} target="_blank" rel="noreferrer">
            PDF officiel
          </a>
        </p>
        <div className="cta-grid">
          <button type="button" className="primary-button" onClick={() => navigate('/')}>
            Retour a l accueil
          </button>
          <button type="button" className="secondary-button" onClick={startQuiz}>
            Lancer un quiz de 40 questions
          </button>
        </div>
      </section>

      {themeStats.map((theme) => (
        <section key={theme.id} className="card">
          <div className="section-heading">
            <h2>{theme.title}</h2>
            <span>{theme.questions.length} questions</span>
          </div>
          <ol className="official-list" start={theme.start}>
            {theme.questions.map((question) => (
              <li key={`${theme.id}-${question}`}>{question}</li>
            ))}
          </ol>
        </section>
      ))}
    </main>
  )
}
