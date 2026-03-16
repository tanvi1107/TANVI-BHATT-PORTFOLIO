import Section from '../components/Section'
import Card from '../components/Card'
import Chip from '../components/Chip'
import { PROJECTS } from '../data/projects'
import { ExternalLink, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import { staggerParent, childUp } from '../motion'

export default function Projects() {
  return (
    <Section id="projects" title="Projects" className="bg-[#0a0a0a]">
      <motion.div variants={staggerParent(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map(p => (
          <motion.div key={p.id} variants={childUp}>
            <Card className="relative">
              <div className="relative overflow-hidden rounded-2xl">
                <img src={p.image} loading="lazy" alt={`${p.title} cover`} className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                {/* glass overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" aria-hidden></div>
              </div>
              <div className="mt-4 space-y-3">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-sm text-muted">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map(t => <Chip key={t}>{t}</Chip>)}
                </div>
                <div className="flex gap-3 pt-1">
                  {p.links.live && (
                    <a className="text-sm text-primary hover:underline inline-flex items-center gap-1" href={p.links.live} target="_blank" rel="noreferrer">
                      <ExternalLink className="h-4 w-4" /> Live
                    </a>
                  )}
                  {p.links.github && (
                    <a className="text-sm text-muted hover:text-foreground inline-flex items-center gap-1" href={p.links.github} target="_blank" rel="noreferrer">
                      <Github className="h-4 w-4" /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
