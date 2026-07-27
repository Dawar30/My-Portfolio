import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, personalInfo } from '../data/portfolioData'
import useActiveSection from '../hooks/useActiveSection'

const sectionIds = navLinks.map((l) => l.href.replace('#', ''))

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)
  const location = useLocation()
  const navigate = useNavigate()
  const onHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => (document.body.style.overflow = '')
  }, [open])

  const handleNav = (e, href) => {
    e.preventDefault()
    setOpen(false)
    if (!onHome) {
      navigate('/' + href)
      return
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-strong shadow-lg shadow-black/20' : 'bg-transparent'
        }`}
      >
        <nav className="container-max flex items-center justify-between px-5 sm:px-8 lg:px-12 h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            onClick={(e) => onHome && handleNav(e, '#about')}
            className="group flex items-center gap-2"
            aria-label={`${personalInfo.name} home`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent-light to-accent-dark font-extrabold text-white shadow-lg shadow-accent/30">
              {personalInfo.firstName[0]}
            </span>
            <span className="hidden sm:block font-bold tracking-tight">
              {personalInfo.firstName}
              <span className="text-accent-light">.</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '')
              const isActive = onHome && active === id
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-0 -z-10 rounded-lg bg-white/5"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => handleNav(e, '#contact')}
              className="btn-primary text-sm !px-5 !py-2.5"
            >
              Let&apos;s talk
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden grid h-10 w-10 place-items-center rounded-lg glass text-white"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="fixed top-0 right-0 z-50 h-full w-72 max-w-[80vw] glass-strong border-l border-white/10 p-8 pt-24 md:hidden"
            >
              <ul className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleNav(e, link.href)}
                      className="block rounded-lg px-4 py-3 text-lg font-medium text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={(e) => handleNav(e, '#contact')}
                className="btn-primary mt-6 w-full"
              >
                Let&apos;s talk
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
