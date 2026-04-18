import { formatCategoryLabel } from '../data/categoryLabels'
import type { OptionIndex, Question } from '../types'

const letters = ['A', 'B', 'C', 'D']

interface QuestionCardProps {
  question: Question
  selectedAnswer: OptionIndex | null
  onSelect: (answer: OptionIndex) => void
}

export function QuestionCard({ question, selectedAnswer, onSelect }: QuestionCardProps) {
  return (
    <article className="card question-card">
      <div className="question-meta">
        <span className={`badge badge-${question.category}`}>{formatCategoryLabel(question.category)}</span>
        <span className="kind-pill">
          {question.kind === 'situational' ? 'Mise en situation' : 'Connaissances'}
        </span>
      </div>
      <h2>{question.question}</h2>
      <div className="options-grid">
        {question.options.map((option, index) => {
          const optionIndex = index as OptionIndex
          const isSelected = selectedAnswer === optionIndex

          return (
            <button
              key={`${question.id}-${option}`}
              type="button"
              className={`option-button${isSelected ? ' is-selected' : ''}`}
              onClick={() => onSelect(optionIndex)}
              disabled={selectedAnswer !== null}
            >
              <span className="option-letter">{letters[index]}</span>
              <span>{option}</span>
            </button>
          )
        })}
      </div>
    </article>
  )
}
