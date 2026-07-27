/**
 * Decorative animated background: dot grid, floating gradient blobs and a
 * subtle radial vignette. Purely presentational and non-interactive.
 * Rendered once, fixed behind all content.
 */
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Dot / grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern [background-size:44px_44px] opacity-60" />

      {/* Radial fade so the grid dissolves toward the edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#030712_80%)]" />

      {/* Floating gradient blobs */}
      <div className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[120px] animate-blob" />
      <div className="absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full bg-accent-light/10 blur-[120px] animate-blob [animation-delay:4s]" />
      <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-accent-dark/15 blur-[120px] animate-blob [animation-delay:8s]" />
    </div>
  )
}
