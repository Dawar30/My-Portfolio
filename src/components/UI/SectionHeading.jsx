import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../utils/motion'

/**
 * Consistent section heading: small eyebrow label + large gradient title.
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`flex flex-col gap-3 ${alignment}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-sm font-medium text-accent-light">
          <span className="h-px w-6 bg-accent-light/60" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className={`max-w-2xl text-slate-400 text-base md:text-lg ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
