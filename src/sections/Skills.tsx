import Section from '../components/Section'
import Badge from '../components/Badge'
import { motion } from 'framer-motion'
import { staggerParent, childUp } from '../motion'

const skills = [
  { name: 'React', level: 60 },
  { name: 'JavaScript', level: 70 },
  { name: 'Tailwind', level: 80 },
  { name: 'Framer Motion', level: 50 },
  { name: 'Node.js', level: 40 },
  { name: 'HTML 5', level: 90 },
  { name: 'CSS 3', level: 80 },
  { name: 'Figma', level: 60 },
  { name: 'Git', level: 70 },
]

export default function Skills() {
  return (
    <Section id="skills" title="Skills" className="bg-[#0a0a0a]">
      <motion.div 
        variants={staggerParent(0.1)} 
        initial="hidden" 
        whileInView="show" 
        viewport={{ once: true, margin: '-100px' }} 
        className="grid gap-6 sm:grid-cols-2 md:grid-cols-3"
      >
        {skills.map(s => (
          <motion.div 
            key={s.name} 
            variants={childUp} 
            className="rounded-2xl border border-border bg-[#111] p-4 text-sm
                       hover:bg-primary/10 hover:shadow-lg hover:translate-y-1
                       transition-all duration-300 cursor-pointer"
          >
            <div className="mb-2 font-medium">{s.name}</div>
            <div className="progress-bar" role="progressbar" aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100}>
              <span style={{ width: `${s.level}%` }} />
            </div>
            <Badge  >{s.level}%</Badge>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
