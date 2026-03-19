export type Project = {
  id: string
  title: string
  image: string
  description: string
  tech: string[]
  links: { live?: string; github?: string }
}

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'HCD homepage Dashboard',
    description: 'A modern dashboard for managing and visualizing HCD homepage content.',
    image: 'Screenshot 2026-03-19 184728.png',
    tech: ['React', 'Tailwind', 'Framer Motion', 'Vite'],
    links: { live: 'https://hcd-homepage.vercel.app/', github: 'https://github.com/tanvi1107/HCD_Homepage' }
  },
  {
    id: 'p2',
    title: 'personal portfolio',
    description: 'My personal portfolio website built with React and Tailwind CSS, showcasing my projects and skills.',
    image: 'Screenshot 2026-03-19 185438.png',
    tech: ['React', 'Zustand', 'Stripe', 'Tailwind'],
    links: { live: 'https://tanvi-bhatt-portfolio.vercel.app/', github: 'https://github.com/tanvi1107/TANVI-BHATT-PORTFOLIO' }
  }
  
]
//