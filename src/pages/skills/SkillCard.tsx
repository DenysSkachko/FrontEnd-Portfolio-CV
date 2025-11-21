import type { FC } from 'react'
import type { Skill } from '../../types/types'

type SkillCardProps = {
  skill: Skill
}

const SkillCard: FC<SkillCardProps> = ({ skill }) => {
  return (
    <article
      className="col-center text-center rounded-md min-h-30 h-fit bg-light-hover text-dark p-2"
      aria-label={skill.title}
    >
      <img src={skill.logo} alt={skill.title} className="size-12 sm:size-12 mb-4 rounded-[10px]" />
      <h3 className="text-sm sm:text-lg font-bold">{skill.title}</h3>
    </article>
  )
}

export default SkillCard
