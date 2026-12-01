import { motion } from 'framer-motion'
import { Layers } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { DEPTH_LAYER_SPECS, SCENE_IMAGES } from '../../data/journeyData'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'
import { useMouseParallax } from '../../hooks/useMouseParallax'
import { gsap } from '../../lib/gsapSetup'
import { ParallaxTextReveal } from '../ParallaxTextReveal'

export function DepthSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const farImageRef = useRef<HTMLDivElement | null>(null)
  const midFrameRef = useRef<HTMLDivElement | null>(null)
  const ghostTextRef = useRef<HTMLDivElement | null>(null)
  const fgCardLeftRef = useRef<HTMLDivElement | null>(null)
  const fgRingRightRef = useRef<HTMLDivElement | null>(null)

  const [activePlane, setActivePlane] = useState<'far' | 'mid' | 'near'>('mid')
  const { prefersReducedMotion, parallaxScale, allowMouseParallax } =
    useMotionPreferences()

  useMouseParallax(sectionRef, allowMouseParallax, 0.08)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion || parallaxScale === 0) {
      return
    }

    const ctx = gsap.context(() => {
      const scrubConfig = {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.2,
      }

      gsap.fromTo(
        farImageRef.current,
        { yPercent: -12 * parallaxScale, scale: 1.15 },
        {
          yPercent: 14 * parallaxScale,
          scale: 1.03,
          ease: 'none',
          scrollTrigger: scrubConfig,
        },
      )

      gsap.fromTo(
        midFrameRef.current,
        { y: 65 * parallaxScale },
        {
          y: -75 * parallaxScale,
          ease: 'none',
          scrollTrigger: scrubConfig,
        },
      )

      gsap.fromTo(
        ghostTextRef.current,
        { xPercent: -8 * parallaxScale },
        {
          xPercent: 8 * parallaxScale,
          ease: 'none',
          scrollTrigger: scrubConfig,
        },
      )

      gsap.fromTo(
        fgCardLeftRef.current,
        { y: 110 * parallaxScale, rotation: -6 * parallaxScale },
        {
          y: -125 * parallaxScale,
          rotation: 5 * parallaxScale,
          ease: 'none',
          scrollTrigger: scrubConfig,
        },
      )

      gsap.fromTo(
        fgRingRightRef.current,
        { y: 130 * parallaxScale, scale: 0.9 },
        {
          y: -140 * parallaxScale,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: scrubConfig,
        },
      )
    }, section)

    return () => ctx.revert()
  }, [prefersReducedMotion, parallaxScale])

  const selectedSpec =
    DEPTH_LAYER_SPECS.find((spec) => spec.id === activePlane) ??
    DEPTH_LAYER_SPECS[1]

  return (
    <section
      id="depth"
      ref={sectionRef}
      style={{ ['--mx' as string]: '0', ['--my' as string]: '0' }}
      className="relative min-h-[115vh] w-full overflow-hidden bg-[#040712] py-28 sm:py-36"
    >
      <div
        ref={farImageRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 will-change-transform ${
          activePlane === 'far' ? 'opacity-95' : 'opacity-65'
        }`}
      >
        <img
          src={SCENE_IMAGES.depthCanyon}
          alt="Monumental dark obsidian architectural canyon suspended above cosmic mist"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040712] via-[#040712]/45 to-[#040712]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040712]/90 via-[#040712]/35 to-[#040712]/85" />
      </div>

      <div
        ref={ghostTextRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[22%] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap font-display text-[clamp(4.5rem,17vw,16rem)] font-extrabold tracking-tighter uppercase text-outline-light select-none will-change-transform"
      >
        MULTI LAYER DEPTH
      </div>

      <div
        ref={midFrameRef}
        aria-hidden="true"
        className={`pointer-events-none absolute top-[18%] right-[8%] z-10 hidden h-[420px] w-[320px] rounded-[2rem] border transition-all duration-700 lg:block will-change-transform ${
          activePlane === 'mid'
            ? 'border-[#38bdf8]/60 bg-[#0b142c]/35 shadow-[0_0_80px_rgba(56,189,248,0.18)]'
            : 'border-white/15 bg-white/[0.03]'
        } backdrop-blur-sm`}
      >
        <div
          className="flex h-full w-full flex-col justify-between p-6"
          style={{
            transform: allowMouseParallax
              ? 'translate3d(calc(var(--mx) * 18px), calc(var(--my) * 18px), 0)'
              : undefined,
          }}
        >
          <div className="flex items-center justify-between font-mono text-[11px] text-[#38bdf8]">
            <span>MID-PLANE // 02</span>
            <span>Z: -140M</span>
          </div>
          <div className="mx-auto h-36 w-36 rounded-full border border-dashed border-[#8b5cf6]/45 p-4">
            <div className="h-full w-full rounded-full border border-amber-400/35 bg-gradient-to-br from-[#38bdf8]/15 to-[#8b5cf6]/20" />
          </div>
          <div className="font-mono text-[10px] tracking-[0.2em] text-slate-300 uppercase">
            Velocity Vector 0.58x
          </div>
        </div>
      </div>

      <div
        ref={fgCardLeftRef}
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-[12%] left-[4%] z-30 hidden rounded-2xl border p-5 backdrop-blur-xl transition-all duration-700 md:block will-change-transform ${
          activePlane === 'near'
            ? 'border-amber-400/60 bg-[#0b142c]/70 shadow-[0_25px_80px_rgba(245,158,11,0.2)]'
            : 'border-white/15 bg-[#040712]/65'
        }`}
      >
        <div
          style={{
            transform: allowMouseParallax
              ? 'translate3d(calc(var(--mx) * -28px), calc(var(--my) * -24px), 0)'
              : undefined,
          }}
        >
          <p className="font-mono text-[10px] tracking-[0.24em] text-amber-300 uppercase">
            Foreground Plane // 03
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-white">
            1.35x Parallax
          </p>
          <p className="mt-1 max-w-[200px] text-xs leading-relaxed text-slate-300">
            Near-field atmospheric frames accelerate past deeper architectural planes.
          </p>
        </div>
      </div>

      <div
        ref={fgRingRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] bottom-[10%] z-30 hidden h-28 w-28 rounded-full border border-[#38bdf8]/45 bg-gradient-to-br from-[#38bdf8]/20 via-transparent to-[#8b5cf6]/25 backdrop-blur-md md:flex items-center justify-center will-change-transform"
      >
        <span className="font-mono text-[10px] tracking-widest text-white">
          +Z AXIS
        </span>
      </div>

      <div className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <ParallaxTextReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#0b142c]/75 px-4 py-1.5 backdrop-blur-md">
              <Layers className="h-3.5 w-3.5 text-[#38bdf8]" />
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#38bdf8] uppercase">
                Section 02 — The Art Of Depth
              </span>
            </div>
          </ParallaxTextReveal>

          <ParallaxTextReveal delay={0.1}>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,6vw,5.4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-white uppercase">
              EVERY LAYER
              <span className="block bg-gradient-to-r from-[#38bdf8] via-white to-[#a78bfa] bg-clip-text text-transparent">
                TELLS A STORY.
              </span>
            </h2>
          </ParallaxTextReveal>

          <ParallaxTextReveal delay={0.18}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              True depth is choreographed through relative speed. Distant monoliths
              drift with quiet gravity while foreground planes glide swiftly across
              your field of view, creating physical space inside flat glass.
            </p>
          </ParallaxTextReveal>

          <div className="mt-10 rounded-3xl border border-white/12 bg-[#040712]/75 p-6 backdrop-blur-xl sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              {DEPTH_LAYER_SPECS.map((spec) => {
                const isSelected = spec.id === activePlane
                return (
                  <button
                    key={spec.id}
                    type="button"
                    onClick={() => setActivePlane(spec.id)}
                    className={`relative rounded-full px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                      isSelected
                        ? 'text-[#040712]'
                        : 'border border-white/15 text-slate-300 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="depth-plane-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#38bdf8] to-[#8b5cf6]"
                      />
                    )}
                    {spec.label}
                  </button>
                )
              })}
            </div>

            <div className="mt-6 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div>
                <span className="font-mono text-[10px] tracking-[0.22em] text-slate-400 uppercase">
                  Scroll Velocity
                </span>
                <p className="mt-1 font-display text-3xl font-bold text-[#38bdf8]">
                  {selectedSpec.speed}
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] tracking-[0.22em] text-slate-400 uppercase">
                  Spatial Plane
                </span>
                <p className="mt-1 font-display text-3xl font-bold text-white">
                  {selectedSpec.zRange}
                </p>
              </div>
              <div className="sm:col-span-1">
                <span className="font-mono text-[10px] tracking-[0.22em] text-slate-400 uppercase">
                  Behavior
                </span>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  {selectedSpec.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
