import type { FC } from 'react'
import type { Skill } from '../types/types'

type SkillCardProps = {
  skill: Skill
}

const SkillItem: FC<SkillCardProps> = ({ skill }) => {
  return (
    <li
      key={skill.title}
      className="flex items-center gap-1 bg-light-hover px-3 py-2 rounded-md text-sm relative group"
    >
      <img src={skill.logo} alt={skill.title} className="size-9" />
      <span className="bg-dark rounded-md border border-dark-hover px-2 py-1 absolute -bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs transition-all duration-300">
        {skill.title}
      </span>
    </li>
  )
}

export default SkillItem
