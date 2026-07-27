import { useEffect, useState } from 'react'

/**
 * Soft glow that follows the cursor on pointer-capable (desktop) devices.
 * Disabled on touch devices and when the user prefers reduced motion.
 */
export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -300, y: -300 })
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    setEnabled(true)
    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  if (!enabled) return null

  return (
    <div
      className="pointer-events-none fixed z-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl transition-transform duration-150 ease-out"
      style={{ left: pos.x, top: pos.y }}
      aria-hidden="true"
    />
  )
}
