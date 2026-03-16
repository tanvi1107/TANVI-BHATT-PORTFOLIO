import { PropsWithChildren } from 'react'

export default function Badge({ children }: PropsWithChildren) {
  return <span className="rounded-full bg-card px-3 py-1 text-xs text-muted ring-1 ring-border">{children}</span>
}
