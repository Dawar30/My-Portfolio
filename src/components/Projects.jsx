import { motion } from 'framer-motion'
import { Github } from 'lucide-react'
import { projects, socials } from '../data/portfolioData'
import SectionHeading from './UI/SectionHeading'
import ProjectCard from './ProjectCard'
import { staggerContainer, fadeUp, viewportOnce } from '../utils/motion'

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-max">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects"
          subtitle="A selection of backend & full-stack projects. Swap these for your own repositories anytime — the layout adapts automatically."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 text-center"
        >
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Github size={18} /> See more on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
