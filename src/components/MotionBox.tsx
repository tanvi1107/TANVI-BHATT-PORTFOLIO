import { motion, Variants } from 'framer-motion'
import { PropsWithChildren } from 'react'
import { childUp } from '../motion'

type Props = PropsWithChildren<{ as?: keyof JSX.IntrinsicElements; variants?: Variants; className?: string }>

export default function MotionBox({ as = 'div', variants = childUp, className, children }: Props) {
  const Cmp: any = motion[as]
  return (
    <Cmp variants={variants} className={className}>
      {children}
    </Cmp>
  )
}
