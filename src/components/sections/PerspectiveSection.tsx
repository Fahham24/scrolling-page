import { Eye } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { PERSPECTIVE_METRICS, SCENE_IMAGES } from '../../data/journeyData'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'
import { useMouseParallax } from '../../hooks/useMouseParallax'
import { gsap } from '../../lib/gsapSetup'
import { ParallaxTextReveal } from '../ParallaxTextReveal'

export function PerspectiveSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const portalWrapperRef = useRef<HTMLDivElement | null>(null)
  const portalImageRef = useRef<HTMLImageElement | null>(null)
  const orbWrapperRef = useRef<HTMLDivElement | null>(null)
  const decorativeArcRef = useRef<HTMLDivElement | null>(null)
  const metricRefs = useRef<Array<HTMLSpanElement | null>>([])

  const { prefersReducedMotion, parallaxScale, allowMouseParallax } =
    useMotionPreferences()

  useMouseParallax(sectionRef, allowMouseParallax, 0.08)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) {
      return
    }

    if (prefersReducedMotion || parallaxScale === 0) {
      metricRefs.current.forEach((node, index) => {
        if (!node) {
          return
        }
        const metric = PERSPECTIVE_METRICS[index]
        node.textContent = `${metric.value.toFixed(metric.decimals)}${metric.suffix}`
      })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section,
        { backgroundColor: '#040712' },
        {
          backgroundColor: '#0f0a26',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'center center',
            scrub: true,
          },
        },
      )

      gsap.fromTo(
        portalWrapperRef.current,
        { clipPath: 'inset(14% 0% 14% 0% round 28px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 28px)',
          duration: 1.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: portalWrapperRef.current,
            start: 'top 80%',
            once: true,
          },
        },
      )

      gsap.fromTo(
        portalImageRef.current,
        { yPercent: -10 * parallaxScale, scale: 1.15 },
        {
          yPercent: 10 * parallaxScale,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        },
      )

      gsap.fromTo(
        orbWrapperRef.current,
        { y: 95 * parallaxScale, x: 24 * parallaxScale },
        {
          y: -95 * parallaxScale,
          x: -20 * parallaxScale,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        },
      )

      gsap.fromTo(
        decorativeArcRef.current,
        { rotation: -24 * parallaxScale, y: 60 * parallaxScale },
        {
          rotation: 36 * parallaxScale,
          y: -80 * parallaxScale,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.3,
          },
        },
      )

      PERSPECTIVE_METRICS.forEach((metric, index) => {
        const node = metricRefs.current[index]
        if (!node) {
          return
        }
        const counter = { current: 0 }
        gsap.to(counter, {
          current: metric.value,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = `${counter.current.toFixed(metric.decimals)}${metric.suffix}`
          },
        })
      })
    }, section)

    return () => ctx.revert()
  }, [prefersReducedMotion, parallaxScale])

  return (
    <section
      id="perspective"
      ref={sectionRef}
      style={{ ['--mx' as string]: '0', ['--my' as string]: '0' }}
      className="relative overflow-hidden bg-[#040712] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-40 h-[520px] w-[520px] rounded-full bg-[#8b5cf6]/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-10 h-[440px] w-[440px] rounded-full bg-[#38bdf8]/12 blur-[130px]"
      />

      <div
        ref={decorativeArcRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-[6%] z-0 h-72 w-72 rounded-full border border-dashed border-white/10 will-change-transform"
      >
        <div className="m-8 h-[calc(100%-4rem)] w-[calc(100%-4rem)] rounded-full border border-[#38bdf8]/25" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-6">
          <div
            ref={portalWrapperRef}
            className="relative aspect-[3/4] w-full overflow-hidden rounded-[28px] border border-white/15 bg-[#070d1f] shadow-[0_35px_90px_rgba(2,4,10,0.85)]"
          >
            <img
              ref={portalImageRef}
              src={SCENE_IMAGES.perspectivePortal}
              alt="Minimalist obsidian and luminous glass archway framing a glowing electric blue ocean horizon"
              loading="lazy"
              className="h-full w-full object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#040712]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-slate-200 uppercase">
              <span>PORTAL // 03-A</span>
              <span className="text-[#38bdf8]">CLIP REVEAL ACTIVE</span>
            </div>
          </div>

          <div
            ref={orbWrapperRef}
            className="relative z-20 -mt-20 ml-auto w-[58%] max-w-[260px] sm:-mt-28 sm:mr-[-24px] lg:-mr-10 will-change-transform"
          >
            <div
              className="overflow-hidden rounded-3xl border border-white/20 bg-[#070d1f]/80 p-2 shadow-[0_30px_80px_rgba(2,4,10,0.9)] backdrop-blur-xl"
              style={{
                transform: allowMouseParallax
                  ? 'translate3d(calc(var(--mx) * 20px), calc(var(--my) * 20px), 0)'
                  : undefined,
              }}
            >
              <img
                src={SCENE_IMAGES.perspectiveOrb}
                alt="Levitating iridescent obsidian glass sphere reflecting electric blue and copper light"
                loading="lazy"
                className="aspect-square w-full rounded-2xl object-cover"
              />
              <div className="flex items-center justify-between px-2 pt-2.5 pb-1 font-mono text-[10px] tracking-[0.18em] text-slate-300">
                <span>ORB // +02</span>
                <span className="text-amber-300">DRIFT +1.4X</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <ParallaxTextReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8b5cf6]/35 bg-[#8b5cf6]/10 px-4 py-1.5 backdrop-blur-md">
              <Eye className="h-3.5 w-3.5 text-[#a78bfa]" />
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#c4b5fd] uppercase">
                Section 03 — A Different Perspective
              </span>
            </div>
          </ParallaxTextReveal>

          <ParallaxTextReveal delay={0.1}>
            <h2 className="mt-6 font-display text-[clamp(2.3rem,5.4vw,4.8rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-white uppercase">
              CHANGE THE WAY
              <span className="block bg-gradient-to-r from-[#a78bfa] via-[#38bdf8] to-amber-300 bg-clip-text text-transparent">
                YOU SEE THE WORLD.
              </span>
            </h2>
          </ParallaxTextReveal>

          <ParallaxTextReveal delay={0.18}>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              <p>
                Shift your vantage point by a few degrees and familiar horizons
                open into new geometries. As the backdrop transitions from abyssal
                navy into deep cosmic violet, opposing visual planes glide past
                one another in calibrated harmony.
              </p>
              <p className="font-serif text-xl italic text-slate-200">
                “Motion is not decoration — it is how space reveals its hidden
                architecture.”
              </p>
            </div>
          </ParallaxTextReveal>

          <div className="mt-11 grid grid-cols-2 gap-4 sm:gap-5">
            {PERSPECTIVE_METRICS.map((metric, index) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-md transition-colors hover:border-[#38bdf8]/40"
              >
                <span
                  ref={(el) => {
                    metricRefs.current[index] = el
                  }}
                  className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                >
                  0{metric.suffix}
                </span>
                <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
