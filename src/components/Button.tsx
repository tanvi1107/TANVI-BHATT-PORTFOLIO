import { motion } from 'framer-motion'
import { PropsWithChildren } from 'react'

type Props = PropsWithChildren<{ href?: string; onClick?: () => void; variant?: 'primary' | 'ghost'; download?: boolean; ariaLabel?: string }>

export default function Button({ href, onClick, variant = 'primary', download, ariaLabel, children }: Props) {
  const classes =
    variant === 'primary'
      ? 'inline-flex items-center gap-2 rounded-2xl bg-primary/20 text-primary hover:bg-primary/25 focus-visible:ring-2 ring-primary px-4 py-2 transition'
      : 'inline-flex items-center gap-2 rounded-2xl border border-border text-foreground/80 hover:bg-card focus-visible:ring-2 ring-primary px-4 py-2 transition'

  const MotionA = motion.a
  const MotionBtn = motion.button

  const common = { whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 } }

  return href ? (
    <MotionA {...common} className={classes} href={href} aria-label={ariaLabel} download={download}>
      {children}
    </MotionA>
  ) : (
    <MotionBtn {...common} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </MotionBtn>
  )
}
