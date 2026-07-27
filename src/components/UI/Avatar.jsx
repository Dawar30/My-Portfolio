import { useState } from 'react'
import { personalInfo } from '../../data/portfolioData'

/**
 * Profile avatar with a graceful gradient-initials fallback.
 * Loads the real GitHub avatar; if it fails, shows a premium gradient badge.
 */
export default function Avatar({ className = '', imgClassName = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-accent-light via-accent to-accent-dark text-white font-extrabold ${className}`}
        aria-label={personalInfo.name}
      >
        <span className="text-[38%] leading-none tracking-tight">
          {personalInfo.firstName?.[0]}
          {personalInfo.name.split(' ')[1]?.[0]}
        </span>
      </div>
    )
  }

  return (
    <img
      src={personalInfo.avatar}
      alt={`${personalInfo.name} — ${personalInfo.headline}`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className} ${imgClassName}`}
    />
  )
}
