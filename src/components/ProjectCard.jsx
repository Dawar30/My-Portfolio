import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react'
import { scaleIn } from '../utils/motion'

/**
 * A single project card. Renders a generated gradient cover when no
 * screenshot (`project.image`) is provided.
 */
export default function ProjectCard({ project }) {
  return (
    <motion.article
      variants={scaleIn}
      whileHover={{ y: -8 }}
      className="gradient-border group relative flex flex-col overflow-hidden rounded-2xl glass transition-shadow duration-300 hover:shadow-2xl hover:shadow-accent/10"
    >
      {/* Cover */}
      <Link
        to={`/project/${project.slug}`}
        className="relative block aspect-video overflow-hidden"
        aria-label={`${project.title} case study`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-dark-800 to-dark-900">
            <div className="absolute inset-0 bg-grid-pattern [background-size:22px_22px] opacity-40" />
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-accent/30 blur-3xl transition-transform duration-500 group-hover:scale-125" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-mono text-2xl font-bold text-white/90">
                {project.title.split(' ')[0]}
                <span className="text-accent-light">/</span>
              </span>
            </div>
          </div>
        )}
        <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full glass-strong opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight size={16} className="text-white" />
        </span>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-white">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        {/* Tech badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-accent/50 hover:text-white"
          >
            <Github size={15} /> Code
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-accent/50 hover:text-white"
            >
              <ExternalLink size={15} /> Live
            </a>
          )}
          <Link
            to={`/project/${project.slug}`}
            className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-accent-light hover:text-white transition-colors"
          >
            Case study <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
