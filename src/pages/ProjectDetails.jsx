import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Target,
  Lightbulb,
  Boxes,
  TriangleAlert,
  GraduationCap,
  TrendingUp,
  Rocket,
} from 'lucide-react'
import { projects } from '../data/portfolioData'
import Seo from '../components/UI/Seo'
import { fadeUp, staggerContainer } from '../utils/motion'

/** Renders a titled block with an icon; supports string or string[] body. */
function Block({ icon: Icon, title, children }) {
  return (
    <motion.div variants={fadeUp} className="rounded-2xl glass p-6">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-white">
        <Icon size={18} className="text-accent-light" /> {title}
      </h2>
      {children}
    </motion.div>
  )
}

function List({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-2 text-sm text-slate-300">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-light" />
          {it}
        </li>
      ))}
    </ul>
  )
}

export default function ProjectDetails() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!project) {
    return (
      <div className="grid min-h-[70vh] place-items-center px-6 text-center">
        <div>
          <h1 className="text-3xl font-bold">Project not found</h1>
          <p className="mt-2 text-slate-400">This case study doesn&apos;t exist (yet).</p>
          <Link to="/#projects" className="btn-primary mt-6">
            <ArrowLeft size={18} /> Back to projects
          </Link>
        </div>
      </div>
    )
  }

  return (
    <article className="section-padding !pt-28">
      <Seo title={project.title} description={project.tagline} path={`/project/${project.slug}`} />

      <div className="container-max max-w-4xl">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-accent-light"
        >
          <ArrowLeft size={16} /> Back to projects
        </Link>

        {/* Header */}
        <motion.header
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6"
        >
          <h1 className="text-3xl font-extrabold sm:text-4xl md:text-5xl">
            <span className="text-gradient">{project.title}</span>
          </h1>
          <p className="mt-3 text-lg text-slate-400">{project.tagline}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
              <Github size={16} /> Repository
            </a>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
          </div>
        </motion.header>

        {/* Cover / architecture placeholder */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative mt-8 aspect-video overflow-hidden rounded-2xl glass"
        >
          <div className="absolute inset-0 bg-grid-pattern [background-size:26px_26px] opacity-40" />
          <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-accent/25 blur-3xl" />
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <Boxes size={40} className="mx-auto text-accent-light" />
              <p className="mt-2 font-mono text-sm text-slate-400">
                Architecture diagram / screenshots placeholder
              </p>
            </div>
          </div>
        </motion.div>

        {/* Content blocks */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate="visible"
          className="mt-8 grid gap-5"
        >
          <Block icon={Target} title="Overview">
            <p className="text-sm leading-relaxed text-slate-300">{project.overview}</p>
          </Block>

          <div className="grid gap-5 md:grid-cols-2">
            <Block icon={TriangleAlert} title="The Problem">
              <p className="text-sm leading-relaxed text-slate-300">{project.problem}</p>
            </Block>
            <Block icon={Lightbulb} title="The Solution">
              <p className="text-sm leading-relaxed text-slate-300">{project.solution}</p>
            </Block>
          </div>

          <Block icon={Boxes} title="Architecture">
            <p className="text-sm leading-relaxed text-slate-300">{project.architecture}</p>
          </Block>

          <div className="grid gap-5 md:grid-cols-2">
            <Block icon={TriangleAlert} title="Challenges">
              <List items={project.challenges} />
            </Block>
            <Block icon={GraduationCap} title="Lessons Learned">
              <List items={project.lessons} />
            </Block>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Block icon={TrendingUp} title="Results">
              <List items={project.results} />
            </Block>
            <Block icon={Rocket} title="Future Improvements">
              <List items={project.improvements} />
            </Block>
          </div>
        </motion.div>

        <div className="mt-10 text-center">
          <Link to="/#projects" className="btn-secondary">
            <ArrowLeft size={18} /> Back to all projects
          </Link>
        </div>
      </div>
    </article>
  )
}
