import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/constant'
import Container from './Container'
import { useScrollSpy } from '../hooks/useScrollSpy'

export default function Navbar() {
  const ids = NAV_LINKS.map(l => l.id)
  const active = useScrollSpy(ids, 140)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.pushState(null, '', `#${id}`)
  }

  return (
    <nav className={`sticky top-0 z-50 backdrop-blur ${scrolled ? 'bg-background/70 border-b border-border' : ''}`}>
      <Container>
        <div className="flex h-16 items-center justify-between">
          <button onClick={() => go('hero')} className="font-semibold tracking-tight text-foreground">{"{ }"} <span className="text-primary">Portfolio</span></button>
          <ul className="hidden gap-6 md:flex">
            {NAV_LINKS.map(link => (
              <li key={link.id}>
                <button
                  onClick={() => go(link.id)}
                  className={`relative px-2 py-1 text-sm text-muted hover:text-foreground transition focus-visible:outline-primary ${active === link.id ? 'text-foreground' : ''}`}
                >
                  {link.label}
                  <span className={`pointer-events-none absolute -bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded bg-primary transition-all ${active === link.id ? 'w-full' : ''}`}/>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </nav>
  )
}
