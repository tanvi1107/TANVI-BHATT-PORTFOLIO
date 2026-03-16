import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import BackToTop from './components/BackToTop'
import { pageVariants } from './motion'

export default function App() {
  // Hash routing support on mount
  // (If URL has #section, scroll smoothly)
  if (typeof window !== 'undefined') {
    const id = location.hash.slice(1)
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 0)
  }

  return (
    <div>
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key="page"
          initial="initial"
          animate="enter"
          exit="exit"
          variants={pageVariants}
          className="min-h-screen"
        >
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <BackToTop />
    </div>
  )
}
