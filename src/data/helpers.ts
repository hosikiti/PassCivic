import type { OptionIndex, Question, QuestionCategory } from '../types'

interface KnowledgeSeed {
  prompts: [string, string, string]
  options: [string, string, string, string]
  correctAnswer: OptionIndex
  explanation: string
}

interface SituationalSeed {
  question: string
  options: [string, string, string, string]
  correctAnswer: OptionIndex
  explanation: string
}

function padId(value: number) {
  return value.toString().padStart(3, '0')
}

export function buildCategoryQuestions(
  category: QuestionCategory,
  knowledgeSeeds: KnowledgeSeed[],
  situationalSeeds: SituationalSeed[]
): Question[] {
  const questions: Question[] = []

  knowledgeSeeds.forEach((seed) => {
    seed.prompts.forEach((prompt) => {
      questions.push({
        id: `${category}-${padId(questions.length + 1)}`,
        question: prompt,
        options: seed.options,
        correctAnswer: seed.correctAnswer,
        category,
        kind: 'knowledge',
        explanation: seed.explanation
      })
    })
  })

  situationalSeeds.forEach((seed) => {
    questions.push({
      id: `${category}-${padId(questions.length + 1)}`,
      question: seed.question,
      options: seed.options,
      correctAnswer: seed.correctAnswer,
      category,
      kind: 'situational',
      explanation: seed.explanation
    })
  })

  return questions
}
