import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { MapPin, Briefcase, Code2, GraduationCap } from 'lucide-react'
import { personalInfo, stats, education, certifications } from '../data/portfolioData'
import SectionHeading from './UI/SectionHeading'
import Avatar from './UI/Avatar'
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motion'

const statIcons = [Briefcase, Code2, GraduationCap, MapPin]

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-max">
        <SectionHeading
          eyebrow="About Me"
          title="A bit about my journey"
          subtitle="Backend-focused, full-stack minded — here's what drives my work."
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Photo */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="gradient-border relative overflow-hidden rounded-3xl glass p-2">
              <div className="overflow-hidden rounded-2xl">
                <Avatar
                  className="aspect-[4/5] w-full rounded-2xl transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
            {/* Location badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full glass-strong px-4 py-2 text-sm text-slate-200 shadow-lg">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-accent-light" />
                {personalInfo.location}
              </span>
            </div>
          </motion.div>

          {/* Text + stats */}
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.p variants={fadeUp} className="text-lg leading-relaxed text-slate-300">
              {personalInfo.about}
            </motion.p>

            {/* Stat cards */}
            <motion.div variants={fadeUp} className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat, i) => {
                const Icon = statIcons[i % statIcons.length]
                return (
                  <div
                    key={stat.label}
                    className="gradient-border rounded-2xl glass p-4 text-center transition-transform duration-300 hover:-translate-y-1"
                  >
                    <Icon size={20} className="mx-auto mb-2 text-accent-light" />
                    <div className="text-xl font-extrabold text-white sm:text-2xl">
                      {stat.display ? (
                        <span className="text-sm sm:text-base">{stat.display}</span>
                      ) : (
                        <CountUp end={stat.value} duration={2} enableScrollSpy scrollSpyOnce suffix={stat.suffix || ''} />
                      )}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
                  </div>
                )
              })}
            </motion.div>

            {/* Education & certifications */}
            <motion.div variants={fadeUp} className="mt-8 grid gap-4 sm:grid-cols-2">
              {education.map((edu) => (
                <div key={edu.school} className="rounded-2xl glass p-5">
                  <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-accent-light">
                    <GraduationCap size={16} /> Education
                  </div>
                  <h3 className="font-semibold text-white">{edu.degree}</h3>
                  <p className="text-sm text-slate-400">{edu.school}</p>
                  <p className="mt-1 text-xs text-slate-500">{edu.duration}</p>
                </div>
              ))}
              <div className="rounded-2xl glass p-5">
                <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-accent-light">
                  <span>♾️</span> Certifications
                </div>
                <ul className="space-y-1">
                  {certifications.map((c) => (
                    <li key={c.name} className="text-sm text-slate-300">
                      {c.url ? (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-accent-light"
                        >
                          {c.name}
                        </a>
                      ) : (
                        c.name
                      )}
                      <span className="block text-xs text-slate-500">{c.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
