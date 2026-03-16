import { PropsWithChildren } from 'react'
export default function Chip({ children }: PropsWithChildren) {
  return <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs text-primary">{children}</span>
}
