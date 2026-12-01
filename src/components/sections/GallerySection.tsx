import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Maximize2,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { GALLERY_ITEMS, scrollToSection } from '../../data/journeyData'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'
import { gsap } from '../../lib/gsapSetup'
import type { GalleryDimension, GalleryItem } from '../../types/parallax'
import { ParallaxTextReveal } from '../ParallaxTextReveal'

const DIMENSIONS: GalleryDimension[] = [
  'All',
  'Nature',
  'Architecture',
  'Space',
  'Imagination',
]

interface GalleryCardProps {
  item: GalleryItem
  onSelect: (item: GalleryItem) => void
  parallaxScale: number
  allowMouseParallax: boolean
  prefersReducedMotion: boolean
}

function GalleryCard({
  item,
  onSelect,
  parallaxScale,
  allowMouseParallax,
  prefersReducedMotion,
}: GalleryCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const spotlightRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const card = cardRef.current
    const image = imageRef.current
    if (!card || !image || prefersReducedMotion || parallaxScale === 0) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        { y: item.parallaxOffset * -0.5 * parallaxScale },
        {
          y: item.parallaxOffset * 0.5 * parallaxScale,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.15,
          },
        },
      )

      gsap.fromTo(
        image,
        { yPercent: -8 * parallaxScale, scale: 1.14 },
        {
          yPercent: 8 * parallaxScale,
          scale: 1.14,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.15,
          },
        },
      )
    }, card)

    return () => ctx.revert()
  }, [item.parallaxOffset, parallaxScale, prefersReducedMotion])

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!allowMouseParallax || !cardRef.current) {
      return
    }
    const rect = cardRef.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    const rotateY = (x - 0.5) * 6.5
    const rotateX = (0.5 - y) * 6.5
    cardRef.current.style.transform = `perspective(960px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '1'
      spotlightRef.current.style.background = `radial-gradient(420px circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, ${item.accentColor}26, transparent 60%)`
    }
  }

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        'perspective(960px) rotateX(0deg) rotateY(0deg)'
    }
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0'
    }
  }

  return (
    <motion.button
      ref={cardRef}
      type="button"
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect(item)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={`Inspect ${item.title} — ${item.subtitle}`}
      className={`group relative flex w-full flex-col overflow-hidden rounded-[26px] border border-white/12 bg-[#070d1f] text-left shadow-[0_25px_70px_rgba(2,4,10,0.7)] transition-[transform,border-color] duration-300 ease-out hover:border-white/30 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${item.gridClass}`}
    >
      <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
        <img
          ref={imageRef}
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040712] via-[#040712]/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-75" />
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#040712]/70 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-slate-200 uppercase backdrop-blur-md">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: item.accentColor }}
            />
            {item.index} · {item.dimension}
          </span>

          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#040712]/65 text-white opacity-80 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#38bdf8]/60 group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
          <p className="font-mono text-[10px] tracking-[0.22em] text-slate-300 uppercase">
            {item.coordinates} · {item.depthRatio}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {item.title}
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-slate-300">
            {item.subtitle}
          </p>
        </div>
      </div>
    </motion.button>
  )
}

export function GallerySection() {
  const [selectedDimension, setSelectedDimension] =
    useState<GalleryDimension>('All')
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null)

  const { prefersReducedMotion, parallaxScale, allowMouseParallax } =
    useMotionPreferences()

  const filteredItems = useMemo(() => {
    if (selectedDimension === 'All') {
      return GALLERY_ITEMS
    }
    return GALLERY_ITEMS.filter((item) => item.dimension === selectedDimension)
  }, [selectedDimension])

  const stepActiveItem = useCallback(
    (direction: -1 | 1) => {
      if (!activeItem) {
        return
      }
      const list = filteredItems.length > 0 ? filteredItems : GALLERY_ITEMS
      const currentIndex = list.findIndex((item) => item.id === activeItem.id)
      const nextIndex = (currentIndex + direction + list.length) % list.length
      setActiveItem(list[nextIndex])
    },
    [activeItem, filteredItems],
  )

  useEffect(() => {
    if (!activeItem) {
      return
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveItem(null)
      } else if (event.key === 'ArrowRight') {
        stepActiveItem(1)
      } else if (event.key === 'ArrowLeft') {
        stepActiveItem(-1)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeItem, stepActiveItem])

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#040712] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[#38bdf8]/8 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <ParallaxTextReveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 backdrop-blur-md">
                <Compass className="h-3.5 w-3.5 text-[#38bdf8]" />
                <span className="font-mono text-[11px] tracking-[0.22em] text-slate-200 uppercase">
                  Section 04 — Immersive Visual Gallery
                </span>
              </div>
            </ParallaxTextReveal>

            <ParallaxTextReveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.3rem,5.8vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-white uppercase">
                EXPLORE THE
                <span className="block bg-gradient-to-r from-[#38bdf8] via-[#a78bfa] to-amber-300 bg-clip-text text-transparent">
                  UNEXPECTED.
                </span>
              </h2>
            </ParallaxTextReveal>
          </div>

          <div className="flex flex-wrap gap-2">
            {DIMENSIONS.map((dimension) => {
              const isActive = selectedDimension === dimension
              return (
                <button
                  key={dimension}
                  type="button"
                  onClick={() => setSelectedDimension(dimension)}
                  className={`relative rounded-full px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                    isActive
                      ? 'text-[#040712]'
                      : 'border border-white/15 bg-white/[0.03] text-slate-300 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-white"
                    />
                  )}
                  {dimension}
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-9"
        >
          {filteredItems.map((item) => (
            <GalleryCard
              key={item.id}
              item={item}
              onSelect={setActiveItem}
              parallaxScale={parallaxScale}
              allowMouseParallax={allowMouseParallax}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} detail view`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#02040a]/90 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-[#070d1f] shadow-[0_40px_120px_rgba(0,0,0,0.9)] lg:grid-cols-12"
            >
              <div className="relative aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[480px]">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070d1f] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#070d1f]/60" />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.22em] text-[#38bdf8] uppercase">
                      {activeItem.index} · {activeItem.dimension}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveItem(null)}
                      aria-label="Close modal"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-white/40 hover:bg-white/15 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 font-serif text-lg italic text-slate-300">
                    {activeItem.subtitle}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {activeItem.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-[#040712]/70 p-4">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                        Coordinates
                      </span>
                      <p className="mt-1 font-mono text-xs text-slate-200">
                        {activeItem.coordinates}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                        Parallax Ratio
                      </span>
                      <p className="mt-1 font-mono text-xs text-[#38bdf8]">
                        {activeItem.depthRatio}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepActiveItem(-1)}
                      aria-label="Previous artwork"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#38bdf8]/60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepActiveItem(1)}
                      aria-label="Next artwork"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#38bdf8]/60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveItem(null)
                      scrollToSection('floating')
                    }}
                    className="rounded-full bg-white px-5 py-2.5 text-xs font-bold tracking-wider text-[#040712] uppercase transition-colors hover:bg-[#38bdf8] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  >
                    Next Dimension
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
