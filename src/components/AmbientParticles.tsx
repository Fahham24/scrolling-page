import { useEffect, useRef } from 'react'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

interface Particle {
  x: number
  y: number
  radius: number
  speedY: number
  speedX: number
  alpha: number
  depth: number
  hue: string
}

const HUES = ['56, 189, 248', '139, 92, 246', '248, 250, 252', '245, 158, 11']

export function AmbientParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const { prefersReducedMotion, isMobile, isLowPower } = useMotionPreferences()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return
    }
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      return
    }

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const count = prefersReducedMotion
      ? 28
      : isMobile || isLowPower
        ? 36
        : 76

    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.7 + Math.random() * 1.8,
      speedY: -(0.08 + Math.random() * 0.28),
      speedX: (Math.random() - 0.5) * 0.14,
      alpha: 0.18 + Math.random() * 0.55,
      depth: 0.2 + Math.random() * 0.8,
      hue: HUES[i % HUES.length],
    }))

    let lastScrollY = window.scrollY
    let scrollVelocity = 0
    let rafId = 0

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`
        ctx.fill()
      }
    }

    if (prefersReducedMotion) {
      drawStatic()
      window.addEventListener('resize', resize, { passive: true })
      return () => {
        window.removeEventListener('resize', resize)
      }
    }

    const render = () => {
      const currentScroll = window.scrollY
      const delta = currentScroll - lastScrollY
      lastScrollY = currentScroll
      scrollVelocity += (delta - scrollVelocity) * 0.14

      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        p.y += p.speedY - scrollVelocity * 0.18 * p.depth
        p.x += p.speedX

        if (p.y < -12) {
          p.y = height + 12
        } else if (p.y > height + 12) {
          p.y = -12
        }

        if (p.x < -12) {
          p.x = width + 12
        } else if (p.x > width + 12) {
          p.x = -12
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`
        ctx.fill()
      }

      rafId = window.requestAnimationFrame(render)
    }

    rafId = window.requestAnimationFrame(render)
    window.addEventListener('resize', resize, { passive: true })

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [prefersReducedMotion, isMobile, isLowPower])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 opacity-75"
    />
  )
}
