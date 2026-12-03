import { useRef } from 'react'
import { IconSprite } from './components/Icon'
import Effects from './components/Effects/Effects'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home'
import Freelance from './components/Freelance/Freelance'
import FreelanceProjects from './components/FreelanceProjects/FreelanceProjects'
import Projects from './components/Projects/Projects'
import Experience from './components/Experience/Experience'
import Skills from './components/Skills/Skills'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import useSiteMotion from './hooks/useSiteMotion'
import './App.css'

export default function App() {
  const root = useRef(null)
  useSiteMotion(root)
  return (
    <div ref={root}>
      <IconSprite />
      <Effects /> 
      <Navbar />
      <main>
        <Home />
        <Freelance />
        <FreelanceProjects />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
    </div>
  )
}
