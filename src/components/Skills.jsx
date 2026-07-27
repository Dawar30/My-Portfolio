import { motion } from 'framer-motion'
import { skills } from '../data/portfolioData'
import SectionHeading from './UI/SectionHeading'
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from '../utils/motion'

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="container-max">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills & Technologies"
          subtitle="The tools I reach for to design, build and ship reliable systems."
        />

        <div className="mt-14 space-y-10">
          {skills.map((group) => (
            <motion.div
              key={group.category}
              variants={staggerContainer(0.06)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <motion.h3
                variants={fadeUp}
                className="mb-4 flex items-center gap-3 text-lg font-semibold text-slate-200"
              >
                <span className="h-4 w-1 rounded-full bg-gradient-to-b from-accent-light to-accent-dark" />
                {group.category}
              </motion.h3>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {group.items.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={scaleIn}
                    whileHover={{ y: -4 }}
                    className={`gradient-border group relative flex items-center gap-3 overflow-hidden rounded-xl glass p-4 transition-shadow duration-300 hover:glow-blue`}
                  >
                    {/* Hover gradient wash */}
                    <span
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${group.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                    />
                    <span className="relative text-2xl leading-none">{skill.icon}</span>
                    <span className="relative text-sm font-medium text-slate-200">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
