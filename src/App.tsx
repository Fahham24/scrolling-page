import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import { AmbientParticles } from './components/AmbientParticles'
import { Navbar } from './components/Navbar'
import { DepthSection } from './components/sections/DepthSection'
import { FinaleSection } from './components/sections/FinaleSection'
import { FloatingWorldSection } from './components/sections/FloatingWorldSection'
import { GallerySection } from './components/sections/GallerySection'
import { HeroSection } from './components/sections/HeroSection'
import { PerspectiveSection } from './components/sections/PerspectiveSection'
import { ScrollTrigger } from './lib/gsapSetup'

export function App() {
  useEffect(() => {
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 300)

    const handleLoad = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener('load', handleLoad)

    return () => {
      window.clearTimeout(refreshId)
      window.removeEventListener('load', handleLoad)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#040712] text-[#f8fafc]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#040712]"
        >
          Skip to main content
        </a>
        <AmbientParticles />
        <Navbar />
        <main id="main-content" className="relative z-20">
          <HeroSection />
          <DepthSection />
          <PerspectiveSection />
          <GallerySection />
          <FloatingWorldSection />
          <FinaleSection />
        </main>
      </div>
    </MotionConfig>
  )
}

export default App
