import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { useMotionPreferences } from '../hooks/useMotionPreferences'
import { gsap } from '../lib/gsapSetup'

interface ParallaxTextRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  yOffset?: number
}

export function ParallaxTextReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 42,
}: ParallaxTextRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const { prefersReducedMotion } = useMotionPreferences()

  useEffect(() => {
    const element = containerRef.current
    if (!element || prefersReducedMotion) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: yOffset,
          clipPath: 'inset(0% 0% 24% 0%)',
        },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 86%',
            once: true,
          },
        },
      )
    }, element)

    return () => ctx.revert()
  }, [prefersReducedMotion, delay, yOffset])

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}
