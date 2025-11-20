import type { FC } from 'react'
import type { Project } from '../../types/types'
import { useProjectStore } from '../../store/useProjectStore'
import { BsArrowUpRightCircleFill } from 'react-icons/bs'

type projectCardProps = {
  project: Project
}

const ProjectCard: FC<projectCardProps> = ({ project }) => {
  const { setSelectedProject } = useProjectStore()

  return (
    <article className="group relative flex flex-col items-center text-center rounded-md h-fit text-dark overflow-hidden cursor-pointer border border-dark-hover">
      <button
        onClick={() => setSelectedProject(project)}
        className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/40 flex items-center justify-center text-light"
        aria-label={project.title}
      >
        <BsArrowUpRightCircleFill className="text-3xl "/>
      </button> 

      <div className="w-full h-40 overflow-hidden">
        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
      </div>

      <h3 className="absolute bottom-0 w-full font-medium text-sm px-4 py-0.5 text-light bg-dark">
        {project.title}
      </h3>
    </article>
  )
}

export default ProjectCard
