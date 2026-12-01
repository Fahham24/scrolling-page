import { ArrowUp, Compass, RotateCcw } from 'lucide-react'
import { useEffect, useRef } from 'react'
import {
  NAVIGATION_ITEMS,
  SCENE_IMAGES,
  scrollToSection,
} from '../../data/journeyData'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'
import { useMouseParallax } from '../../hooks/useMouseParallax'
import { gsap } from '../../lib/gsapSetup'
import { ParallaxTextReveal } from '../ParallaxTextReveal'

export function FinaleSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const bgRef = useRef<HTMLDivElement | null>(null)
  const fgHorizonRef = useRef<HTMLDivElement | null>(null)
  const glowOrbRef = useRef<HTMLDivElement | null>(null)

  const { prefersReducedMotion, parallaxScale, allowMouseParallax } =
    useMotionPreferences()

  useMouseParallax(sectionRef, allowMouseParallax, 0.07)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion || parallaxScale === 0) {
      return
    }

    const ctx = gsap.context(() => {
      const trigger = {
        trigger: section,
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: 1.2,
      }

      gsap.fromTo(
        bgRef.current,
        { yPercent: -10 * parallaxScale, scale: 1.18 },
        {
          yPercent: 0,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: trigger,
        },
      )

      gsap.fromTo(
        fgHorizonRef.current,
        { y: 70 * parallaxScale },
        {
          y: -18 * parallaxScale,
          ease: 'none',
          scrollTrigger: trigger,
        },
      )

      gsap.fromTo(
        glowOrbRef.current,
        { scale: 0.75, opacity: 0.35 },
        {
          scale: 1.15,
          opacity: 0.85,
          ease: 'none',
          scrollTrigger: trigger,
        },
      )
    }, section)

    return () => ctx.revert()
  }, [prefersReducedMotion, parallaxScale])

  return (
    <section
      id="finale"
      ref={sectionRef}
      style={{ ['--mx' as string]: '0', ['--my' as string]: '0' }}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#02040a] pt-32"
    >
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <div
          className="h-full w-full"
          style={{
            transform: allowMouseParallax
              ? 'translate3d(calc(var(--mx) * -12px), calc(var(--my) * -8px), 0)'
              : undefined,
          }}
        >
          <img
            src={SCENE_IMAGES.finaleHorizon}
            alt="Mirror-still midnight ocean reflecting an endless cosmic aurora horizon"
            loading="lazy"
            className="h-full w-full object-cover object-center opacity-80"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#050816] via-[#040712]/35 to-[#02040a]" />
      </div>

      <div
        ref={glowOrbRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 z-10 h-[380px] w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#38bdf8]/20 via-[#8b5cf6]/25 to-amber-400/20 blur-[130px] will-change-transform"
      />

      <div
        ref={fgHorizonRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-28 z-10 h-32 opacity-70 will-change-transform"
      >
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0,120 Q360,40 720,95 T1440,80 L1440,160 L0,160 Z"
            fill="#02040a"
            fillOpacity="0.82"
          />
        </svg>
      </div>

      <div className="relative z-20 mx-auto flex max-w-5xl flex-1 flex-col items-center justify-center px-5 pb-20 text-center sm:px-8">
        <ParallaxTextReveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#040712]/65 px-4 py-1.5 font-mono text-[11px] tracking-[0.26em] text-amber-300 uppercase backdrop-blur-md">
            Section 06 — Final Destination
          </span>
        </ParallaxTextReveal>

        <ParallaxTextReveal delay={0.1}>
          <h2 className="mt-7 font-display text-[clamp(2.8rem,9vw,8rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-white uppercase">
            THE JOURNEY
            <span className="block bg-gradient-to-r from-white via-[#38bdf8] to-amber-300 bg-clip-text text-transparent">
              NEVER ENDS.
            </span>
          </h2>
        </ParallaxTextReveal>

        <ParallaxTextReveal delay={0.2}>
          <p className="mt-7 max-w-xl font-serif text-xl italic text-slate-200 sm:text-2xl">
            “Every scroll opens a new perspective. Keep exploring.”
          </p>
        </ParallaxTextReveal>

        <ParallaxTextReveal delay={0.28}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              className="group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-xs font-bold tracking-[0.22em] text-[#040712] uppercase shadow-[0_0_50px_rgba(56,189,248,0.3)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#38bdf8] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" />
              <span>EXPLORE AGAIN</span>
            </button>
          </div>
        </ParallaxTextReveal>
      </div>

      <footer className="relative z-20 border-t border-white/10 bg-[#02040a]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5">
              <Compass className="h-4 w-4 text-[#38bdf8]" />
            </span>
            <div>
              <p className="font-display text-sm font-bold tracking-[0.2em] text-white uppercase">
                PARALLAX — BEYOND THE HORIZON
              </p>
              <p className="font-mono text-[11px] text-slate-400">
                Multi-Layer Spatial Motion Experience
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAVIGATION_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="font-mono text-xs tracking-wider text-slate-400 uppercase transition-colors hover:text-[#38bdf8] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] rounded px-1"
              >
                {item.numeral} {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            aria-label="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center self-start rounded-full border border-white/20 bg-white/5 text-white transition-all hover:border-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#040712] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] lg:self-auto"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </section>
  )
}
