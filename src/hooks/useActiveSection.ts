import { useEffect, useState } from 'react'
import type { SectionId } from '../types/parallax'

const SECTION_IDS: SectionId[] = [
  'hero',
  'depth',
  'perspective',
  'gallery',
  'floating',
  'finale',
]

export function useActiveSection(): {
  activeSection: SectionId
  scrollProgress: number
} {
  const [activeSection, setActiveSection] = useState<SectionId>('hero')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId
            setActiveSection(id)
          }
        }
      },
      {
        rootMargin: '-35% 0px -35% 0px',
        threshold: 0.05,
      },
    )

    for (const element of elements) {
      observer.observe(element)
    }

    let rafPending = false
    const updateProgress = () => {
      rafPending = false
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      if (maxScroll <= 0) {
        setScrollProgress(0)
        return
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)))
    }

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true
        window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return { activeSection, scrollProgress }
}
