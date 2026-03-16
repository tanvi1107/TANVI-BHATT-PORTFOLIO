import { PropsWithChildren } from 'react'
import Container from './Container'

type Props = PropsWithChildren<{ id: string; title?: string; ariaLabel?: string ;className?: string }>

export default function Section({ id, title, ariaLabel, children ,className}: Props) {
  return (
    <section id={id} aria-label={ariaLabel ?? title} className={`py-16 sm:py-24 ${className ?? ''}`}>
      <Container>
        {title && <h2 className="mb-8 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h2>}
        {children}
      </Container>
    </section>
  )
}
