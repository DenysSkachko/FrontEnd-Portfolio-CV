import { type FC } from 'react'

type AboutCardProps = {
  title: string
  subtitle?: string
  period?: string
  image?: string
  flag?: string
  type: 'work' | 'edu' | 'lang'
}

const AboutCard: FC<AboutCardProps> = ({ title, subtitle, period, image, flag, type }) => {
  return (
    <article className={`relative rounded-md overflow-hidden ${type === 'lang' ? 'w-full ' : ''}${image && 'group'}`}>
      {image && <img src={image} alt={title} className="w-full object-cover absolute inset-0 scale-125" />}
      <div
        className={`relative min-w-50 ${
          period ? 'h-30' : 'h-fit'
        } ${image ? 'bg-black/60' : 'bg-dark-hover'} text-white p-4 flex flex-col justify-between opacity-100 group-hover:opacity-0 transition-opacity duration-500`}
      >
        <div>
          <div className="flex justify-between"><h3 className="font-semibold">
            {title} 
          </h3>
          {flag && <img src={flag} alt={title} className="hidden sm:block w-8 h-5 object-cover rounded-sm" />}</div>
          {subtitle && <p className="text-sm text-accent">{subtitle}</p>}
        </div>
        {period && <span className="text-sm bg-accent text-dark px-2 py-1 rounded">{period}</span>}
      </div>
    </article>
  )
}

export default AboutCard
