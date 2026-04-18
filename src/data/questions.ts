import type { OptionIndex, Question, QuestionCategory, QuestionKind } from '../types'
import { cultureQuestions } from './questions.culture'
import { droitsQuestions } from './questions.droits'
import { europeQuestions } from './questions.europe'
import { geographieQuestions } from './questions.geographie'
import { histoireQuestions } from './questions.histoire'
import { institutionsQuestions } from './questions.institutions'
import { officialQuizQuestions } from './questions.official'
import { valeursQuestions } from './questions.valeurs'

export const questionBank: Question[] = [
  ...officialQuizQuestions,
  ...valeursQuestions,
  ...institutionsQuestions,
  ...droitsQuestions,
  ...histoireQuestions,
  ...geographieQuestions,
  ...cultureQuestions,
  ...europeQuestions
]

export const questionsById = new Map(questionBank.map((question) => [question.id, question]))

const categories: QuestionCategory[] = [
  'valeurs',
  'institutions',
  'droits',
  'histoire',
  'geographie',
  'culture',
  'societe',
  'europe'
]

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]]
  }
  return copy
}

function pickRandom<T>(items: T[], count: number) {
  return shuffle(items).slice(0, count)
}

function randomizeQuestionOptions(question: Question): Question {
  const order = shuffle([0, 1, 2, 3] as OptionIndex[])
  const randomizedOptions = order.map((index) => question.options[index]) as Question['options']
  const randomizedCorrectAnswer = order.indexOf(question.correctAnswer) as OptionIndex

  return {
    ...question,
    options: randomizedOptions,
    correctAnswer: randomizedCorrectAnswer
  }
}

export function getQuestionsByIds(ids: string[]): Question[] {
  return ids
    .map((id) => questionsById.get(id))
    .filter((question): question is Question => Boolean(question))
}

function sampleBalancedQuestions(count: number): Question[] {
  const buckets = categories.map((category) =>
    shuffle(questionBank.filter((question) => question.category === category))
  )
  const selected: Question[] = []
  let bucketIndex = 0

  while (selected.length < count && buckets.some((bucket) => bucket.length > 0)) {
    const bucket = buckets[bucketIndex % buckets.length]
    if (bucket.length > 0) {
      selected.push(bucket.shift()!)
    }
    bucketIndex += 1
  }

  if (selected.length < count) {
    const selectedIds = new Set(selected.map((question) => question.id))
    const fallback = shuffle(questionBank.filter((question) => !selectedIds.has(question.id)))
    return shuffle([...selected, ...fallback.slice(0, count - selected.length)])
  }

  return shuffle(selected)
}

function sampleOfficialExam(): Question[] {
  const knowledge = questionBank.filter((question) => question.kind === 'knowledge')
  const situational = questionBank.filter((question) => question.kind === 'situational')
  return shuffle([...pickRandom(knowledge, 28), ...pickRandom(situational, 12)])
}

export function buildSessionQuestions(count: number): Question[] {
  const baseQuestions = count === 40 ? sampleOfficialExam() : sampleBalancedQuestions(count)
  return baseQuestions.map(randomizeQuestionOptions)
}

export function getQuestionCountByKind(kind: QuestionKind) {
  return questionBank.filter((question) => question.kind === kind).length
}

export function getQuestionCountByCategory(category: QuestionCategory) {
  return questionBank.filter((question) => question.category === category).length
}
