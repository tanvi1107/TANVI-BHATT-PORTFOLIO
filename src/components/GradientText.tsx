import { PropsWithChildren } from 'react'
export default function GradientText({ children }: PropsWithChildren) {
  return (
    <span className="bg-gradient-to-r from-primary via-emerald-400 to-primary/80 bg-clip-text text-transparent">
      {children}
    </span>
  )
}
