import { useEffect } from 'react'
import ProjectCard from './ProjectCard'
import ProjectDetails from './ProjectDetails'
import { projectData } from '../../data/projects'
import { usePaginationStore } from '../../store/usePaginationStore'
import { useProjectStore } from '../../store/useProjectStore'

const Projects = () => {
  const { setData, getPageData } = usePaginationStore()
  const { selectedProject } = useProjectStore()

  useEffect(() => {
    setData(projectData)
  }, [setData])

  const currentProjects = getPageData()

  return (
    <section className="flex gap-10">
      {selectedProject ? (
        <ProjectDetails />
      ) : (
        <section className="grid grid-cols-2 md:grid-cols-3 gap-3 flex-1">
          {currentProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </section>
      )}
    </section>
  )
}

export default Projects
