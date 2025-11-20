import type { Skill } from "../types/types";

export const skillsTabs = [
  { id: 'main', label: 'Main' },
  { id: 'base', label: 'Base' },
  { id: 'backend', label: 'Backend' },
  { id: 'tools', label: 'Tools' },
  { id: 'libs', label: 'Libraries' },
  { id: 'others', label: 'Others' },
]

export const skillsData: Record<string, { title: string; logo: string }[]> = {
  main: [
    { title: 'JavaScript', logo: '/skills/js.svg' },
    { title: 'React', logo: '/skills/react.svg' },
    { title: 'Next.js', logo: '/skills/next.svg' },
    { title: 'TypeScript', logo: '/skills/typescript.svg' },
    { title: 'Tailwind', logo: '/skills/tailwind.svg' },
    { title: 'Vercel', logo: '/skills/vercel.svg' },
    { title: 'Redux', logo: '/skills/redux.svg' },
    { title: 'Framer Motion', logo: '/skills/framer-motion.svg' },
    { title: 'GitHub', logo: '/skills/github.svg' },
  ],

  base: [
    { title: 'HTML5', logo: '/skills/html5.svg' },
    { title: 'CSS3', logo: '/skills/css3.svg' },
    { title: 'SASS', logo: '/skills/sass.svg' },
  ],

  backend: [
    { title: 'Node.js', logo: '/skills/nodejs.svg' },
    { title: 'Express.js', logo: '/skills/express.svg' },
    { title: 'MongoDB', logo: '/skills/mongodb.svg' },
    { title: 'Mongoose', logo: '/skills/mongoose.svg' },
    { title: 'PHP', logo: '/skills/php.svg' },
    { title: 'Supabase', logo: '/skills/supabase.svg' },
    { title: 'WordPress', logo: '/skills/wordpress.svg' },
  ],

  tools: [
    { title: 'Git', logo: '/skills/git.svg' },
    { title: 'Vite', logo: '/skills/vite.svg' },
    { title: 'VS Code', logo: '/skills/vscode.svg' },
    { title: 'npm', logo: '/skills/npm.svg' },
    { title: 'Prettier', logo: '/skills/prettier.svg' },
    { title: 'ESLint', logo: '/skills/eslint.svg' },
    { title: 'Figma', logo: '/skills/figma.svg' },
  ],

  libs: [
    { title: 'GSAP', logo: '/skills/gsap.svg' },
    { title: 'TanStack', logo: '/skills/tanstack.svg' },
    { title: 'Axios', logo: '/skills/axios.svg' },
    { title: 'Zustand', logo: '/skills/zustand.png' },
    { title: 'Zod', logo: '/skills/zod.webp' },
  ],

  others: [
    { title: 'ACF', logo: '/skills/acf.png' },
    { title: 'Photoshop', logo: '/skills/photoshop.svg' },
    { title: 'UploadThing', logo: '/skills/uploadthing.svg' },
    { title: 'Clerk', logo: '/skills/clerk.jpeg' },
  ],
}

export const allSkills: Skill[] = Object.values(skillsData).flat()