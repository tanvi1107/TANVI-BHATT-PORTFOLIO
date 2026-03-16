import { useEffect, useState } from 'react'

export function useScrollSpy(ids: string[], offset = 120) {
  const [active, setActive] = useState<string>(ids[0] ?? '')
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: `-${offset}px 0px -60% 0px`, threshold: [0.2, 0.6] }
    )
    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [ids, offset])
  return active
}
