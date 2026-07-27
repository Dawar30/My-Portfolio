import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Background from './components/UI/Background'
import CursorGlow from './components/UI/CursorGlow'
import ScrollProgress from './components/UI/ScrollProgress'

// Route-based code splitting.
const Home = lazy(() => import('./pages/Home'))
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'))

/** Wraps each route in a smooth fade transition. */
function Page({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <div className="relative min-h-screen">
      <Background />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />

      <main>
        <Suspense fallback={<div className="grid min-h-screen place-items-center text-slate-500">Loading…</div>}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <Page>
                    <Home />
                  </Page>
                }
              />
              <Route
                path="/project/:slug"
                element={
                  <Page>
                    <ProjectDetails />
                  </Page>
                }
              />
              {/* Fallback → home */}
              <Route
                path="*"
                element={
                  <Page>
                    <Home />
                  </Page>
                }
              />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}
