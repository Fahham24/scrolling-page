import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Compass, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAVIGATION_ITEMS, scrollToSection } from '../data/journeyData'
import { useActiveSection } from '../hooks/useActiveSection'
import type { SectionId } from '../types/parallax'

export function Navbar() {
  const { activeSection, scrollProgress } = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)
  const [elevated, setElevated] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setElevated(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleNavigate = (id: SectionId) => {
    setMenuOpen(false)
    scrollToSection(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-white/5"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#38bdf8] via-[#8b5cf6] to-[#f59e0b] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 transition-all duration-500 sm:px-8 ${
          elevated
            ? 'mt-3 rounded-2xl border border-white/10 bg-[#040712]/75 shadow-[0_20px_50px_rgba(2,4,10,0.65)] backdrop-blur-xl mx-3 sm:mx-6 xl:mx-auto'
            : 'bg-transparent'
        }`}
      >
        <button
          type="button"
          onClick={() => handleNavigate('hero')}
          className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] rounded-lg px-1 py-0.5 cursor-pointer"
          aria-label="PARALLAX — Return to top"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-colors group-hover:border-[#38bdf8]/60">
            <Compass className="h-4 w-4 text-[#38bdf8] transition-transform duration-700 group-hover:rotate-90" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.22em] text-white">
              PARALLAX
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
              BEYOND HORIZON
            </span>
          </span>
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`relative rounded-full px-3.5 py-2 text-xs font-medium tracking-wider uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#38bdf8]/35 bg-white/10"
                    />
                  )}
                  <span className="mr-1.5 font-mono text-[10px] text-[#38bdf8]">
                    {item.numeral}
                  </span>
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-slate-300 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />
            <span>{Math.round(scrollProgress * 100)}% DEPTH</span>
          </div>

          <button
            type="button"
            onClick={() =>
              handleNavigate(activeSection === 'finale' ? 'hero' : 'gallery')
            }
            className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold tracking-wider text-[#040712] uppercase transition-all hover:bg-[#38bdf8] hover:text-[#02040a] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] sm:inline-flex"
          >
            <span>{activeSection === 'finale' ? 'Restart' : 'Explore'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#38bdf8]/50 lg:hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-3 mt-2 rounded-2xl border border-white/15 bg-[#040712]/95 p-5 shadow-2xl backdrop-blur-2xl sm:mx-6 lg:hidden"
          >
            <ul className="grid gap-1.5">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(item.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white/10 text-white'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#38bdf8]">
                          {item.numeral}
                        </span>
                        <span className="font-display text-base font-semibold tracking-wide">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400" />
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
