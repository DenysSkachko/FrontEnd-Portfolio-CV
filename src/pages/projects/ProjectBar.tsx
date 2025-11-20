import { FaGithub } from 'react-icons/fa6'
import { FaYoutube } from 'react-icons/fa6'
import Pagination from '../../components/Pagination'
import LongLink from '../../ui/LongLink'

const ProjectBar = () => {
  return (
    <div className="w-50 bg-dark-hover flex flex-col justify-between p-2 relative rounded-md">
      <div className="flex flex-col gap-3">
        <p className="text-sm text-light/70 font-rajdhani tracking-wide px-1 pt-1">
          On this page, you can see a list of all the projects I’ve participated in. for each project, you can view the
          open-source code on GitHub, a video demonstration of the project on YouTube, as well as a link to the live
          website and a list of the technologies used in the project. enjoy exploring!
        </p>

        <div className="flex flex-col gap-2 px-1">
          <LongLink link="https://github.com/DenysSkachko" className="bg-light-hover text-dark">
            <FaGithub /> GitHub
          </LongLink>
          <LongLink link="https://www.youtube.com/@DenysSkachko" className="bg-accent">
            <FaYoutube /> YouTube
          </LongLink>
        </div>
      </div>

      <Pagination />
    </div>
  )
}

export default ProjectBar
