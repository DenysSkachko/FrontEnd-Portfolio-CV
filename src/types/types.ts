export type Project = {
  title: string
  image: string
  video?: string
  link?: string
  git?: string
  youtube?: string
  tech?: Skill['title'][]
  color?: string
}

export type Skill = {
  title: string
  logo: string
}