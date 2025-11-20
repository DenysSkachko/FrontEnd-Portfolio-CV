import { allSkills } from '../data/skills'
import type { Skill } from '../types/types'

export const getSkillIcons = (techList?: string[]) => {
  if (!techList) return []
  return techList
    .map((title) => allSkills.find((s) => s.title === title))
    .filter(Boolean) as Skill[]
}
