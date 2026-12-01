import { useEffect, useState } from 'react'

export interface MotionPreferences {
  prefersReducedMotion: boolean
  isMobile: boolean
  isTablet: boolean
  isLowPower: boolean
  parallaxScale: number
  allowMouseParallax: boolean
}

function getSnapshot(): MotionPreferences {
  if (typeof window === 'undefined') {
    return {
      prefersReducedMotion: false,
      isMobile: false,
      isTablet: false,
      isLowPower: false,
      parallaxScale: 1,
      allowMouseParallax: true,
    }
  }

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  const width = window.innerWidth
  const isMobile = width < 768
  const isTablet = width >= 768 && width < 1024
  const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches
  const hardwareCores =
    typeof navigator !== 'undefined' && navigator.hardwareConcurrency
      ? navigator.hardwareConcurrency
      : 8
  const isLowPower = hardwareCores <= 4

  let parallaxScale = 1
  if (prefersReducedMotion) {
    parallaxScale = 0
  } else if (isMobile) {
    parallaxScale = 0.35
  } else if (isTablet || isLowPower) {
    parallaxScale = 0.65
  }

  const allowMouseParallax =
    !prefersReducedMotion && !hasCoarsePointer && !isMobile

  return {
    prefersReducedMotion,
    isMobile,
    isTablet,
    isLowPower,
    parallaxScale,
    allowMouseParallax,
  }
}

export function useMotionPreferences(): MotionPreferences {
  const [prefs, setPrefs] = useState<MotionPreferences>(getSnapshot)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerQuery = window.matchMedia('(pointer: coarse)')

    const update = () => setPrefs(getSnapshot())

    motionQuery.addEventListener('change', update)
    pointerQuery.addEventListener('change', update)
    window.addEventListener('resize', update, { passive: true })

    return () => {
      motionQuery.removeEventListener('change', update)
      pointerQuery.removeEventListener('change', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return prefs
}
