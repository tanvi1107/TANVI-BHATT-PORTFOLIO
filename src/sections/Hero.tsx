import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import GradientText from '../components/GradientText'
import Button from '../components/Button'
import Container from '../components/Container'
import { SOCIALS } from '../data/constant'

function useTypingEffect(text: string, speed = 50, enabled = true) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!enabled) return
    setDisplayed('')
    setDone(false)
    let i = 0
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1))
      i++
      if (i >= text.length) {
        clearInterval(interval)
        setDone(true)
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed, enabled])

  return { displayed, done }
}

export default function Hero() {
  const heading = "Hi, I'm Tanvi Bhatt"
  const subtitle = "Frontend Developer building fast, accessible, and delightful web experiences."

  const { displayed: typedHeading, done: headingDone } = useTypingEffect(heading, 60, true)
  const { displayed: typedSubtitle, done: subtitleDone } = useTypingEffect(subtitle, 30, headingDone)

  return (
    <header id="hero" aria-label="Hero" className="relative overflow-hidden pb-24 pt-20 sm:pt-32 bg-[#0a0a0a]">
      <Container>
        <div className="mx-auto max-w-3xl text-center">

          {/* Typing heading */}
          <h1 className="mb-4 text-4xl font-semibold tracking-tight sm:text-6xl min-h-[1.2em]">
            {typedHeading.length >= heading.length ? (
              <>Hi, I'm <GradientText>Tanvi Bhatt</GradientText></>
            ) : (
              <>
                {typedHeading}
                <span className="animate-pulse">|</span>
              </>
            )}
          </h1>

          {/* Typing subtitle */}
          <p className="mx-auto mb-6 max-w-2xl text-muted min-h-[3rem]">
            {headingDone && (
              <>
                {typedSubtitle}
                {!subtitleDone && <span className="animate-pulse">|</span>}
              </>
            )}
          </p>

          {/* Buttons fade in */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={subtitleDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3"
          >
            <Button href="Tanvi_FE_Updated.pdf" download ariaLabel="Download CV">Download CV</Button>
            <Button href="#contact" variant="ghost" ariaLabel="Contact">Contact</Button>
          </motion.div>

          {/* Socials fade in */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={subtitleDone ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-8 flex items-center justify-center gap-4"
          >
            {SOCIALS.map(s => (
              <a key={s.name} href={s.href} aria-label={s.name} className="text-muted transition hover:text-foreground">
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </motion.div>

        </div>
      </Container>
    </header>
  )
}