import { motion } from 'framer-motion'
import { ArrowDownRight, Sparkles } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { SCENE_IMAGES, scrollToSection } from '../../data/journeyData'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'
import { useMouseParallax } from '../../hooks/useMouseParallax'
import { gsap } from '../../lib/gsapSetup'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const bgLayerRef = useRef<HTMLDivElement | null>(null)
  const midMountainsRef = useRef<HTMLDivElement | null>(null)
  const cloudLayerRef = useRef<HTMLDivElement | null>(null)
  const headingTopRef = useRef<HTMLSpanElement | null>(null)
  const headingBottomRef = useRef<HTMLSpanElement | null>(null)
  const fgShardLeftRef = useRef<HTMLDivElement | null>(null)
  const fgShardRightRef = useRef<HTMLDivElement | null>(null)
  const fgRidgeRef = useRef<HTMLDivElement | null>(null)

  const { prefersReducedMotion, parallaxScale, allowMouseParallax } =
    useMotionPreferences()

  useMouseParallax(sectionRef, allowMouseParallax, 0.07)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion || parallaxScale === 0) {
      return
    }

    const ctx = gsap.context(() => {
      const triggerConfig = {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.1,
      }

      gsap.fromTo(
        bgLayerRef.current,
        { yPercent: 0, scale: 1.16 },
        {
          yPercent: 24 * parallaxScale,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: triggerConfig,
        },
      )

      gsap.to(midMountainsRef.current, {
        yPercent: 18 * parallaxScale,
        ease: 'none',
        scrollTrigger: triggerConfig,
      })

      gsap.to(cloudLayerRef.current, {
        yPercent: 12 * parallaxScale,
        xPercent: -7 * parallaxScale,
        ease: 'none',
        scrollTrigger: triggerConfig,
      })

      gsap.to(headingTopRef.current, {
        y: -54 * parallaxScale,
        x: -18 * parallaxScale,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: triggerConfig,
      })

      gsap.to(headingBottomRef.current, {
        y: -96 * parallaxScale,
        x: 20 * parallaxScale,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: triggerConfig,
      })

      gsap.to(fgShardLeftRef.current, {
        y: -145 * parallaxScale,
        rotation: -14 * parallaxScale,
        ease: 'none',
        scrollTrigger: triggerConfig,
      })

      gsap.to(fgShardRightRef.current, {
        y: -175 * parallaxScale,
        rotation: 16 * parallaxScale,
        ease: 'none',
        scrollTrigger: triggerConfig,
      })

      gsap.to(fgRidgeRef.current, {
        yPercent: -22 * parallaxScale,
        ease: 'none',
        scrollTrigger: triggerConfig,
      })
    }, section)

    return () => ctx.revert()
  }, [prefersReducedMotion, parallaxScale])

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{ ['--mx' as string]: '0', ['--my' as string]: '0' }}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#040712] pt-24 pb-20"
    >
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <div
          className="h-full w-full transition-transform duration-300 ease-out"
          style={{
            transform: allowMouseParallax
              ? 'translate3d(calc(var(--mx) * -10px), calc(var(--my) * -8px), 0)'
              : undefined,
          }}
        >
          <img
            src={SCENE_IMAGES.heroHorizon}
            alt="Twilight cosmic mountain horizon with distant monolith spires"
            className="h-full w-full object-cover object-center opacity-85"
            fetchPriority="high"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#040712]/70 via-[#040712]/25 to-[#040712]" />
        <div className="absolute inset-0 bg-radial-[at_50%_38%] from-[#38bdf8]/12 via-transparent to-[#02040a]/85" />
      </div>

      <div
        ref={midMountainsRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[55vh] will-change-transform"
      >
        <div
          className="h-full w-full"
          style={{
            transform: allowMouseParallax
              ? 'translate3d(calc(var(--mx) * 16px), calc(var(--my) * 10px), 0)'
              : undefined,
          }}
        >
          <svg
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <defs>
              <linearGradient id="midRidge" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0b142c" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#040712" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <path
              d="M0,310 L160,210 L290,260 L470,145 L620,235 L790,120 L955,215 L1145,155 L1310,230 L1440,175 L1440,420 L0,420 Z"
              fill="url(#midRidge)"
            />
            <rect
              x="462"
              y="108"
              width="12"
              height="140"
              fill="#38bdf8"
              fillOpacity="0.16"
            />
            <rect
              x="785"
              y="72"
              width="16"
              height="170"
              fill="#8b5cf6"
              fillOpacity="0.18"
            />
          </svg>
        </div>
      </div>

      <div
        ref={cloudLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-10%] top-[28%] z-10 h-[42vh] opacity-55 mix-blend-screen will-change-transform"
      >
        <div
          className="h-full w-full rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at 30% 50%, rgba(56, 189, 248, 0.22), transparent 55%), radial-gradient(ellipse at 72% 45%, rgba(139, 92, 246, 0.24), transparent 58%)',
          }}
        />
      </div>

      <div
        ref={fgShardLeftRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[22%] left-[4%] z-20 hidden md:block will-change-transform"
      >
        <div
          className="h-44 w-32 rounded-3xl border border-white/15 bg-gradient-to-br from-[#38bdf8]/15 via-white/5 to-transparent p-4 backdrop-blur-md shadow-[0_25px_70px_rgba(2,4,10,0.7)]"
          style={{
            transform: allowMouseParallax
              ? 'translate3d(calc(var(--mx) * 32px), calc(var(--my) * 26px), 0) rotate(-10deg)'
              : 'rotate(-10deg)',
          }}
        >
          <div className="h-full w-full rounded-2xl border border-[#38bdf8]/25 bg-[#040712]/40 p-3 flex flex-col justify-between">
            <span className="font-mono text-[10px] tracking-widest text-[#38bdf8]">
              ALT // 4.2KM
            </span>
            <span className="h-[1px] w-full bg-gradient-to-r from-[#38bdf8]/60 to-transparent" />
            <span className="font-mono text-[10px] text-slate-300">
              PLANE +01
            </span>
          </div>
        </div>
      </div>

      <div
        ref={fgShardRightRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[5%] bottom-[22%] z-20 hidden md:block will-change-transform"
      >
        <div
          className="h-36 w-36 rounded-full border border-[#8b5cf6]/30 bg-gradient-to-tr from-[#8b5cf6]/20 via-white/5 to-[#f59e0b]/15 p-4 backdrop-blur-md shadow-[0_25px_70px_rgba(2,4,10,0.75)]"
          style={{
            transform: allowMouseParallax
              ? 'translate3d(calc(var(--mx) * -36px), calc(var(--my) * -28px), 0)'
              : undefined,
          }}
        >
          <div className="flex h-full w-full items-center justify-center rounded-full border border-white/15">
            <span className="font-mono text-[10px] tracking-[0.22em] text-amber-300">
              360° DEPTH
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-30 mx-auto flex max-w-6xl flex-col items-center px-5 text-center sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#38bdf8]" />
          <span className="font-mono text-[11px] font-medium tracking-[0.26em] text-slate-200 uppercase">
            Chapter 01 — Enter The Journey
          </span>
        </motion.div>

        <h1 className="font-display flex flex-col items-center font-extrabold tracking-tight text-white uppercase select-none">
          <motion.span
            ref={headingTopRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="block text-[clamp(3.2rem,11vw,9.5rem)] leading-[0.88] tracking-[-0.04em] drop-shadow-[0_18px_45px_rgba(2,4,10,0.85)] will-change-transform"
          >
            BEYOND
          </motion.span>
          <motion.span
            ref={headingBottomRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 44 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-1 block bg-gradient-to-r from-white via-[#38bdf8] to-[#a78bfa] bg-clip-text text-[clamp(2.5rem,9vw,7.8rem)] leading-[0.94] tracking-[-0.03em] text-transparent will-change-transform"
          >
            THE HORIZON.
          </motion.span>
        </h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-xl font-serif text-xl italic tracking-wide text-slate-200 sm:text-2xl md:text-[1.65rem]"
        >
          “Scroll through a world where imagination meets motion.”
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollToSection('depth')}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#38bdf8]/50 bg-white px-7 py-3.5 text-xs font-bold tracking-[0.22em] text-[#040712] uppercase shadow-[0_0_40px_rgba(56,189,248,0.28)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#38bdf8] hover:shadow-[0_0_55px_rgba(56,189,248,0.5)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
          >
            <span>START EXPLORING</span>
            <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('gallery')}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-md transition-colors hover:border-[#8b5cf6]/70 hover:bg-white/10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]"
          >
            <span>VIEW GALLERY</span>
          </button>
        </motion.div>
      </div>

      <div
        ref={fgRidgeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-8 z-20 h-32 will-change-transform"
      >
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0,100 C240,35 420,130 720,70 C1020,10 1230,115 1440,55 L1440,160 L0,160 Z"
            fill="#040712"
          />
        </svg>
      </div>

      <button
        type="button"
        onClick={() => scrollToSection('depth')}
        aria-label="Scroll down to Section Two"
        className="group absolute bottom-7 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2.5 text-slate-300 transition-colors hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] rounded-lg px-3 py-1"
      >
        <span className="font-mono text-[10px] tracking-[0.28em] uppercase">
          Scroll To Descend
        </span>
        <span className="relative h-10 w-[1px] overflow-hidden bg-white/20">
          <span className="animate-pulse-line absolute inset-x-0 top-0 h-full bg-gradient-to-b from-[#38bdf8] via-[#8b5cf6] to-transparent" />
        </span>
      </button>
    </section>
  )
}
