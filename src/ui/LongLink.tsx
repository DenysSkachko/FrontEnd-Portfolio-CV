import type { FC } from 'react'

type LongLinkProps = {
  children: React.ReactNode
  link: string
  className: string
}

const LongLink: FC<LongLinkProps> = ({ children, link, className }) => {
  return (
    <a href={link} className={`flex-center px-2 py-1 rounded-md gap-2 ${className}`}>
      {children}
    </a>
  )
}

export default LongLink
