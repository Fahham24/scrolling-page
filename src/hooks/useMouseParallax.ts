import { useEffect } from 'react'
import type { RefObject } from 'react'

export function useMouseParallax(
  containerRef: RefObject<HTMLElement | null>,
  enabled: boolean,
  smoothing = 0.08,
): void {
  useEffect(() => {
    const element = containerRef.current
    if (!element) {
      return
    }

    if (!enabled) {
      element.style.setProperty('--mx', '0')
      element.style.setProperty('--my', '0')
      return
    }

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let rafId = 0

    const handlePointerMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) {
        return
      }
      const normX = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const normY = ((event.clientY - rect.top) / rect.height) * 2 - 1
      targetX = Math.max(-1, Math.min(1, normX))
      targetY = Math.max(-1, Math.min(1, normY))
    }

    const handlePointerLeave = () => {
      targetX = 0
      targetY = 0
    }

    const tick = () => {
      currentX += (targetX - currentX) * smoothing
      currentY += (targetY - currentY) * smoothing
      element.style.setProperty('--mx', currentX.toFixed(4))
      element.style.setProperty('--my', currentY.toFixed(4))
      rafId = window.requestAnimationFrame(tick)
    }

    element.addEventListener('pointermove', handlePointerMove, { passive: true })
    element.addEventListener('pointerleave', handlePointerLeave, {
      passive: true,
    })
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      element.removeEventListener('pointermove', handlePointerMove)
      element.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [containerRef, enabled, smoothing])
}
