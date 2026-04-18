import type { QuestionCategory } from '../types'

export const categoryLabels: Record<QuestionCategory, string> = {
  valeurs: 'Valeurs republicaines',
  institutions: 'Institutions',
  droits: 'Droits et devoirs',
  histoire: 'Histoire',
  geographie: 'Geographie',
  culture: 'Citoyennete',
  societe: 'Societe',
  europe: 'Europe'
}

export function formatCategoryLabel(category: QuestionCategory) {
  return categoryLabels[category]
}
