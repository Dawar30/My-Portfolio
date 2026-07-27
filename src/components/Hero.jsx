import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, ArrowRight, Download } from 'lucide-react'
import { personalInfo, socials } from '../data/portfolioData'
import Avatar from './UI/Avatar'
import { fadeUp, staggerContainer } from '../utils/motion'

/* ---- Typewriter effect for rotating role titles ------------------------ */
function useTypewriter(words, typeSpeed = 90, deleteSpeed = 45, pause = 1600) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => i + 1)
    } else {
      timeout = setTimeout(
        () => {
          setText(
            deleting
              ? current.slice(0, text.length - 1)
              : current.slice(0, text.length + 1),
          )
        },
        deleting ? deleteSpeed : typeSpeed,
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause])

  return text
}

const socialItems = [
  { icon: Github, href: socials.github, label: 'GitHub' },
  { icon: Linkedin, href: socials.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: socials.twitter, label: 'X (Twitter)' },
  { icon: Mail, href: socials.email, label: 'Email' },
]

export default function Hero() {
  const typed = useTypewriter(personalInfo.roles)
  const ref = useRef(null)

  const scrollTo = (sel) => document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] items-center pt-24 pb-16 section-padding"
    >
      <div className="container-max grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        {/* ---- Left: intro ---- */}
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-slate-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {personalInfo.availability}
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.1] tracking-tight"
          >
            Hi, I&apos;m <span className="text-gradient">{personalInfo.name}</span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="mt-4 flex items-center justify-center lg:justify-start text-xl sm:text-2xl md:text-3xl font-semibold text-slate-200"
          >
            <span className="font-mono text-accent-light">&gt;&nbsp;</span>
            <span aria-live="polite">{typed}</span>
            <span className="ml-1 inline-block h-7 w-[3px] animate-pulse bg-accent-light md:h-8" />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mx-auto lg:mx-0 mt-6 max-w-xl text-base md:text-lg leading-relaxed text-slate-400"
          >
            {personalInfo.summary}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <button onClick={() => scrollTo('#projects')} className="btn-primary group">
              View Projects
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a href={personalInfo.resumeUrl} download className="btn-secondary group">
              <Download size={18} className="transition-transform group-hover:translate-y-0.5" />
              Download Resume
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex items-center justify-center lg:justify-start gap-3"
          >
            {socialItems.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-xl glass text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:text-accent-light hover:border-accent/50"
              >
                <Icon size={19} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* ---- Right: avatar in glowing gradient ring ---- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex items-center justify-center"
        >
          {/* Rotating gradient ring */}
          <div className="relative h-64 w-64 sm:h-80 sm:w-80">
            <div className="absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#60A5FA,#2563EB,#030712,#60A5FA)] blur-md opacity-70" />
            <div className="absolute inset-[6px] rounded-full bg-dark-900" />
            <div className="absolute inset-[10px] overflow-hidden rounded-full ring-1 ring-white/10">
              <Avatar className="h-full w-full rounded-full" />
            </div>

            {/* Floating code chips */}
            <motion.div
              className="absolute -left-6 top-10 rounded-xl glass px-3 py-2 font-mono text-xs text-accent-light shadow-lg animate-float"
              style={{ animationDelay: '0s' }}
            >
              node.js
            </motion.div>
            <motion.div
              className="absolute -right-4 bottom-14 rounded-xl glass px-3 py-2 font-mono text-xs text-accent-light shadow-lg animate-float"
              style={{ animationDelay: '2s' }}
            >
              &lt;/api&gt;
            </motion.div>
            <motion.div
              className="absolute -bottom-4 left-1/4 rounded-xl glass px-3 py-2 font-mono text-xs text-accent-light shadow-lg animate-float"
              style={{ animationDelay: '4s' }}
            >
              postgres
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="h-1.5 w-1 rounded-full bg-accent-light"
          />
        </div>
      </motion.div>
    </section>
  )
}
