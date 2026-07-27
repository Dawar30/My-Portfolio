import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Seo from '../components/UI/Seo'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import Contact from '../components/Contact'

/**
 * Single-page home. When navigated to with a hash (e.g. "/#projects"),
 * scroll to that section after mount.
 */
export default function Home() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100)
    }
  }, [location])

  return (
    <>
      <Seo />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  )
}
