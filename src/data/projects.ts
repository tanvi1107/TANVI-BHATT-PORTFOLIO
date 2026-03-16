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
    title: 'DevDeck – Developer Dashboard',
    image: 'https://images.unsplash.com/photo-1526378722400-0062c1c1bb0b?q=80&w=1200&auto=format&fit=crop',
    description: 'Modular dashboard for GitHub issues, CI status, and deployments.',
    tech: ['React', 'Tailwind', 'Framer Motion', 'Vite'],
    links: { live: 'https://example.com/devdeck', github: 'https://github.com/you/devdeck' }
  },
  {
    id: 'p2',
    title: 'ShopSwift – Headless Storefront',
    image: 'https://images.unsplash.com/photo-1519337265831-281ec6cc8514?q=80&w=1200&auto=format&fit=crop',
    description: 'Blazing-fast e‑commerce frontend using cart & checkout APIs.',
    tech: ['React', 'Zustand', 'Stripe', 'Tailwind'],
    links: { live: 'https://example.com/shopswift', github: 'https://github.com/you/shopswift' }
  }
]
//