import { useState } from 'react'
import { skillsData, skillsTabs } from '../../data/skills'
import SkillCard from './SkillCard'
import TabButton from '../../ui/TabButton'

const Skills = () => {
  const [activeTab, setActiveTab] = useState('main')
  const currentSkills = skillsData[activeTab] || []

  return (
    <section className="flex flex-col md:flex-row gap-4 md:gap-10">
      <aside className="flex flex-row flex-wrap md:flex-col gap-2  md:w-50">
        {skillsTabs.map((tab) => (
          <TabButton key={tab.id} tab={tab} onClick={() => setActiveTab(tab.id)} activeTab={activeTab} />
        ))}
      </aside>

      <section className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4 grid-rows-3">
        {currentSkills.map((skill) => (
          <SkillCard skill={skill} key={skill.title} />
        ))}
      </section>
    </section>
  )
}

export default Skills
