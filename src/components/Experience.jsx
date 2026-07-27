import { motion } from 'framer-motion'
import { Briefcase, MapPin } from 'lucide-react'
import { experience } from '../data/portfolioData'
import SectionHeading from './UI/SectionHeading'
import { fadeUp, viewportOnce } from '../utils/motion'

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container-max">
        <SectionHeading
          eyebrow="Career"
          title="Experience"
          subtitle="Where I've been building and shipping backend systems."
        />

        <div className="relative mt-14 mx-auto max-w-3xl">
          {/* Vertical line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-accent-light/60 via-accent/30 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10">
            {experience.map((item, i) => (
              <motion.div
                key={item.company + i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className={`relative pl-12 md:w-1/2 md:pl-0 ${
                  i % 2 === 0 ? 'md:pr-12 md:ml-0' : 'md:pl-12 md:ml-auto'
                }`}
              >
                {/* Node dot */}
                <span
                  className={`absolute left-4 top-2 z-10 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border border-accent/40 bg-dark-800 md:left-auto ${
                    i % 2 === 0 ? 'md:-right-4 md:left-auto md:translate-x-1/2' : 'md:-left-4 md:-translate-x-1/2'
                  }`}
                >
                  <Briefcase size={14} className="text-accent-light" />
                  {item.current && (
                    <span className="absolute inline-flex h-8 w-8 animate-ping rounded-full bg-accent/30" />
                  )}
                </span>

                <div className="gradient-border rounded-2xl glass p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-white">{item.role}</h3>
                    {item.current && (
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-400">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-semibold text-accent-light">{item.company}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                    <span>{item.duration}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} /> {item.location}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {item.description.map((d, j) => (
                      <li key={j} className="flex gap-2 text-sm text-slate-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-light" />
                        {d}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
