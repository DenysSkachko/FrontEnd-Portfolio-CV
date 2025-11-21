import { useState } from 'react'
import { FaPlay, FaBackspace, FaGithub, FaLink, FaYoutube } from 'react-icons/fa'
import { useProjectStore } from '../../store/useProjectStore'
import { getSkillIcons } from '../../utils/getSkillIcons'
import Modal from '../../ui/Modal'
import ProjectButton from '../../ui/ProjectButton'
import SkillItem from '../../ui/SkillItem'

const ProjectDetails = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { selectedProject, clearSelectedProject } = useProjectStore()

  if (!selectedProject) return null

  const skills = getSkillIcons(selectedProject.tech ?? [])

  const handleOpenModal = () => {
    if (selectedProject.video) setIsOpen(true)
  }

  return (
    <section className="flex flex-col flex-1 gap-2">
      <div className="w-full h-40 overflow-hidden rounded-md relative">
        <div
          className="w-full h-full cursor-pointer overflow-hidden group"
          onClick={() => selectedProject.video && handleOpenModal()}
        >
          <img
            src={selectedProject.image}
            alt={selectedProject.title}
            className="w-full h-full object-cover group-hover:scale-125 transition-all duration-300"
          />

          {selectedProject.video && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleOpenModal()
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex-center px-10 py-4 rounded-md bg-dark/50 text-light hover:bg-dark transition"
            >
              <FaPlay className="text-2xl" />
            </button>
          )}
        </div>

        <button
          onClick={clearSelectedProject}
          className="absolute top-2 right-2 flex items-center gap-2 text-sm bg-accent-hover hover:bg-accent text-light px-3 py-2 rounded-md transition z-10"
        >
          <FaBackspace className="text-2xl" />
        </button>

        <h2 className="absolute bottom-0 left-0 bg-dark rounded-tr-xl p-2 pl-6 pr-8 font-bold text-xl z-10">
          {selectedProject.title}
        </h2>
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <section className="w-full aspect-video overflow-hidden rounded-md">
          {selectedProject.video?.includes('youtube') ? (
            <iframe
              src={selectedProject.video}
              title={selectedProject.title}
              className="w-full h-full"
              allowFullScreen
            ></iframe>
          ) : (
            selectedProject.video && (
              <video controls className="w-full h-full object-cover">
                <source src={selectedProject.video} type="video/mp4" />
              </video>
            )
          )}
        </section>
      </Modal>

      <section className="space-y-2">
        <h3 className="px-3 py-2 rounded-md" style={{ backgroundColor: selectedProject.color }}>Tech Stack</h3>
        {skills.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <SkillItem skill={skill} />
            ))}
          </ul>
        )}
      </section>
      <section className="space-y-2">
        <h3 className="bg-dark-hover px-3 py-2 rounded-md">Resources</h3>
        <div className="flex gap-2 ">
          {selectedProject.git && (
            <ProjectButton link={selectedProject.git} className="bg-dark-hover text-light hover:bg-dark-hover/50">
              <FaGithub className="size-9" />
            </ProjectButton>
          )}
          {selectedProject.link && (
            <ProjectButton link={selectedProject.link} className="bg-light text-dark hover:bg-light-hover/70">
              <FaLink className="size-9" />
            </ProjectButton>
          )}
          {selectedProject.youtube && (
            <ProjectButton link={selectedProject.youtube} className="bg-accent text-light hover:bg-accent-hover">
              <FaYoutube className="size-9" />
            </ProjectButton>
          )}
        </div>
      </section>
    </section>
  )
}

export default ProjectDetails
