import type { FC } from 'react'

type projectButtonProps = {
  children: React.ReactNode
  link: string
  className: string
}

const ProjectButton: FC<projectButtonProps> = ({ link, children, className }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`px-3 py-2 text-2xl flex-center rounded-md transition-all duration-300 ${className}`}
    >
      {children}
    </a>
  )
}

export default ProjectButton
