import { motion } from 'framer-motion'
import { Orbit } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'
import { useMouseParallax } from '../../hooks/useMouseParallax'
import { gsap } from '../../lib/gsapSetup'
import { ParallaxTextReveal } from '../ParallaxTextReveal'

type ConstellationMode = 'orbital' | 'aligned' | 'drift'

const MODE_OPTIONS: Array<{ id: ConstellationMode; label: string }> = [
  { id: 'orbital', label: 'Orbital Mode' },
  { id: 'aligned', label: 'Zero-G Align' },
  { id: 'drift', label: 'Gravity Drift' },
]

export function FloatingWorldSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const cubeRef = useRef<HTMLDivElement | null>(null)
  const gyroRef = useRef<HTMLDivElement | null>(null)
  const prismRef = useRef<HTMLDivElement | null>(null)
  const sphereRef = useRef<HTMLDivElement | null>(null)
  const planeTagRef = useRef<HTMLDivElement | null>(null)

  const [mode, setMode] = useState<ConstellationMode>('orbital')
  const { prefersReducedMotion, parallaxScale, allowMouseParallax } =
    useMotionPreferences()

  useMouseParallax(sectionRef, allowMouseParallax, 0.06)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion || parallaxScale === 0) {
      return
    }

    const ctx = gsap.context(() => {
      const trigger = {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.15,
      }

      gsap.fromTo(
        cubeRef.current,
        { y: 120 * parallaxScale, x: -40 * parallaxScale, rotateZ: -18 },
        {
          y: -140 * parallaxScale,
          x: 36 * parallaxScale,
          rotateZ: 42 * parallaxScale,
          ease: 'none',
          scrollTrigger: trigger,
        },
      )

      gsap.fromTo(
        gyroRef.current,
        { y: -90 * parallaxScale, rotateX: 28, rotateY: -22 },
        {
          y: 110 * parallaxScale,
          rotateX: 68,
          rotateY: 46 * parallaxScale,
          ease: 'none',
          scrollTrigger: trigger,
        },
      )

      gsap.fromTo(
        prismRef.current,
        { y: 150 * parallaxScale, x: 45 * parallaxScale, rotateZ: 12 },
        {
          y: -155 * parallaxScale,
          x: -35 * parallaxScale,
          rotateZ: -38 * parallaxScale,
          ease: 'none',
          scrollTrigger: trigger,
        },
      )

      gsap.fromTo(
        sphereRef.current,
        { y: 70 * parallaxScale, scale: 0.88 },
        {
          y: -95 * parallaxScale,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: trigger,
        },
      )

      gsap.fromTo(
        planeTagRef.current,
        { xPercent: 10 * parallaxScale, y: 80 * parallaxScale },
        {
          xPercent: -10 * parallaxScale,
          y: -80 * parallaxScale,
          ease: 'none',
          scrollTrigger: trigger,
        },
      )
    }, section)

    return () => ctx.revert()
  }, [prefersReducedMotion, parallaxScale])

  const modeOffsets = {
    orbital: {
      cube: 'translate-x-0 translate-y-0',
      gyro: 'translate-x-0 translate-y-0',
      prism: 'translate-x-0 translate-y-0',
      sphere: 'translate-x-0 translate-y-0',
    },
    aligned: {
      cube: 'md:translate-x-10 md:translate-y-8',
      gyro: 'md:-translate-x-8 md:translate-y-6',
      prism: 'md:-translate-x-10 md:-translate-y-8',
      sphere: 'md:translate-x-8 md:-translate-y-6',
    },
    drift: {
      cube: 'md:-translate-x-10 md:-translate-y-10',
      gyro: 'md:translate-x-10 md:-translate-y-8',
      prism: 'md:translate-x-12 md:translate-y-10',
      sphere: 'md:-translate-x-8 md:translate-y-8',
    },
  }[mode]

  return (
    <section
      id="floating"
      ref={sectionRef}
      style={{ ['--mx' as string]: '0', ['--my' as string]: '0' }}
      className="relative flex min-h-[110vh] w-full items-center overflow-hidden bg-[#050816] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 22% 28%, rgba(56, 189, 248, 0.16), transparent 45%), radial-gradient(circle at 78% 72%, rgba(139, 92, 246, 0.2), transparent 48%), radial-gradient(circle at 52% 52%, rgba(245, 158, 11, 0.08), transparent 40%)',
        }}
      />

      <div className="perspective-deep relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="preserve-3d relative flex min-h-[560px] flex-col items-center justify-center text-center">
          <div
            ref={cubeRef}
            aria-hidden="true"
            className={`pointer-events-none absolute top-4 left-[4%] hidden transition-transform duration-700 sm:block will-change-transform ${modeOffsets.cube}`}
          >
            <div
              className="preserve-3d relative h-28 w-28"
              style={{
                transform: allowMouseParallax
                  ? 'translate3d(calc(var(--mx) * 34px), calc(var(--my) * 28px), 40px) rotateX(24deg) rotateY(-28deg)'
                  : 'rotateX(24deg) rotateY(-28deg)',
              }}
            >
              <div className="animate-spin-3d preserve-3d relative h-full w-full">
                <div className="absolute inset-0 rounded-2xl border border-[#38bdf8]/45 bg-[#38bdf8]/10 backdrop-blur-sm [transform:translateZ(56px)]" />
                <div className="absolute inset-0 rounded-2xl border border-[#8b5cf6]/45 bg-[#8b5cf6]/10 backdrop-blur-sm [transform:rotateY(180deg)_translateZ(56px)]" />
                <div className="absolute inset-0 rounded-2xl border border-white/25 bg-white/5 [transform:rotateY(90deg)_translateZ(56px)]" />
                <div className="absolute inset-0 rounded-2xl border border-white/25 bg-white/5 [transform:rotateY(-90deg)_translateZ(56px)]" />
                <div className="absolute inset-0 rounded-2xl border border-amber-300/35 bg-amber-400/10 [transform:rotateX(90deg)_translateZ(56px)]" />
                <div className="absolute inset-0 rounded-2xl border border-amber-300/35 bg-amber-400/10 [transform:rotateX(-90deg)_translateZ(56px)]" />
              </div>
            </div>
          </div>

          <div
            ref={gyroRef}
            aria-hidden="true"
            className={`pointer-events-none absolute top-10 right-[6%] hidden transition-transform duration-700 md:block will-change-transform ${modeOffsets.gyro}`}
          >
            <div
              className="preserve-3d relative flex h-44 w-44 items-center justify-center"
              style={{
                transform: allowMouseParallax
                  ? 'translate3d(calc(var(--mx) * -42px), calc(var(--my) * 32px), 60px)'
                  : undefined,
              }}
            >
              <div className="absolute inset-0 rounded-full border border-[#38bdf8]/50 [transform:rotateX(66deg)_rotateY(18deg)] shadow-[0_0_30px_rgba(56,189,248,0.22)]" />
              <div className="absolute inset-3 rounded-full border border-[#8b5cf6]/55 [transform:rotateX(-58deg)_rotateY(42deg)]" />
              <div className="absolute inset-8 rounded-full border border-amber-300/45 [transform:rotateY(68deg)]" />
              <div className="h-5 w-5 rounded-full bg-gradient-to-br from-[#38bdf8] to-[#8b5cf6] shadow-[0_0_24px_#38bdf8]" />
            </div>
          </div>

          <div
            ref={prismRef}
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-6 right-[8%] hidden transition-transform duration-700 sm:block will-change-transform ${modeOffsets.prism}`}
          >
            <div
              className="preserve-3d relative h-28 w-28"
              style={{
                transform: allowMouseParallax
                  ? 'translate3d(calc(var(--mx) * -28px), calc(var(--my) * -32px), 50px) rotateX(36deg) rotateZ(45deg)'
                  : 'rotateX(36deg) rotateZ(45deg)',
              }}
            >
              <div className="animate-float-slow h-full w-full rounded-xl border border-amber-300/45 bg-gradient-to-br from-amber-400/20 via-[#8b5cf6]/20 to-transparent backdrop-blur-md shadow-[0_0_45px_rgba(245,158,11,0.2)]" />
              <div className="absolute inset-3 rounded-lg border border-white/30 [transform:translateZ(26px)]" />
            </div>
          </div>

          <div
            ref={sphereRef}
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-8 left-[7%] hidden transition-transform duration-700 md:block will-change-transform ${modeOffsets.sphere}`}
          >
            <div
              className="relative h-32 w-32 rounded-full border border-white/20 shadow-[0_0_60px_rgba(139,92,246,0.35)]"
              style={{
                background:
                  'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.65), rgba(56,189,248,0.45) 28%, rgba(139,92,246,0.45) 62%, rgba(4,7,18,0.95) 95%)',
                transform: allowMouseParallax
                  ? 'translate3d(calc(var(--mx) * 30px), calc(var(--my) * -28px), 30px)'
                  : undefined,
              }}
            >
              <div className="absolute inset-x-[-18%] top-1/2 h-8 -translate-y-1/2 rounded-full border border-[#38bdf8]/40 [transform:rotateX(74deg)_rotateZ(-16deg)]" />
            </div>
          </div>

          <div
            ref={planeTagRef}
            aria-hidden="true"
            className="pointer-events-none mb-4 font-mono text-[11px] tracking-[0.34em] text-slate-400 uppercase will-change-transform"
          >
            Z-SPACE CONSTELLATION · INTERACTIVE 3D FIELD
          </div>

          <ParallaxTextReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/35 bg-[#0b142c]/70 px-4 py-1.5 backdrop-blur-md">
              <Orbit className="h-3.5 w-3.5 text-[#38bdf8]" />
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#38bdf8] uppercase">
                Section 05 — The Floating World
              </span>
            </div>
          </ParallaxTextReveal>

          <ParallaxTextReveal delay={0.1}>
            <h2
              className="mt-7 max-w-4xl font-display text-[clamp(2.5rem,7vw,6.2rem)] font-extrabold leading-[0.94] tracking-[-0.03em] text-white uppercase transition-transform duration-300 ease-out"
              style={{
                transform: allowMouseParallax
                  ? 'translate3d(calc(var(--mx) * 12px), calc(var(--my) * 10px), 24px)'
                  : undefined,
              }}
            >
              LET YOUR
              <span className="block bg-gradient-to-r from-[#38bdf8] via-white to-[#8b5cf6] bg-clip-text text-transparent">
                IMAGINATION MOVE.
              </span>
            </h2>
          </ParallaxTextReveal>

          <ParallaxTextReveal delay={0.18}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Move your pointer across the field or scroll deeper to watch every
              three-dimensional plane react with independent inertia, rotation,
              and luminous refraction.
            </p>
          </ParallaxTextReveal>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-[#040712]/70 p-1.5 backdrop-blur-xl">
            {MODE_OPTIONS.map((option) => {
              const isSelected = mode === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setMode(option.id)}
                  className={`relative rounded-full px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                    isSelected
                      ? 'text-[#040712]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="floating-mode-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#38bdf8] to-amber-300"
                    />
                  )}
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
