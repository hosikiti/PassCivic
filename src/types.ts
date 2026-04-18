export type QuestionCategory =
  | 'valeurs'
  | 'institutions'
  | 'droits'
  | 'histoire'
  | 'geographie'
  | 'culture'
  | 'societe'
  | 'europe'

export type QuestionKind = 'knowledge' | 'situational'

export type OptionIndex = 0 | 1 | 2 | 3

export interface Question {
  id: string
  question: string
  options: [string, string, string, string]
  correctAnswer: OptionIndex
  category: QuestionCategory
  kind: QuestionKind
  explanation: string
}

export interface QuizSessionState {
  questionIds: string[]
  questions?: Question[]
  answers: Array<OptionIndex | null>
  currentIndex: number
  startedAt: string
}

export interface QuizHistoryEntry {
  date: string
  score: number
  total: number
  durationMs: number
}

export interface QuizRouteState {
  questions: Question[]
  sessionLength: number
  startedAt: string
}

export interface ResultsRouteState {
  questions: Question[]
  answers: Array<OptionIndex | null>
  startedAt: string
}
