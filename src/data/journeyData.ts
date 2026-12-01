import depthCanyonImg from '../assets/images/depth-canyon.webp'
import finaleHorizonImg from '../assets/images/finale-horizon.webp'
import gallery01Img from '../assets/images/gallery-01.webp'
import gallery02Img from '../assets/images/gallery-02.webp'
import gallery03Img from '../assets/images/gallery-03.webp'
import gallery04Img from '../assets/images/gallery-04.webp'
import gallery05Img from '../assets/images/gallery-05.webp'
import gallery06Img from '../assets/images/gallery-06.webp'
import heroHorizonImg from '../assets/images/hero-horizon.webp'
import perspectiveOrbImg from '../assets/images/perspective-orb.webp'
import perspectivePortalImg from '../assets/images/perspective-portal.webp'
import type { GalleryItem, NavigationItem, SectionId } from '../types/parallax'

export const SCENE_IMAGES = {
  heroHorizon: heroHorizonImg,
  depthCanyon: depthCanyonImg,
  perspectivePortal: perspectivePortalImg,
  perspectiveOrb: perspectiveOrbImg,
  finaleHorizon: finaleHorizonImg,
} as const

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { id: 'hero', label: 'Horizon', numeral: '01' },
  { id: 'depth', label: 'Depth', numeral: '02' },
  { id: 'perspective', label: 'Perspective', numeral: '03' },
  { id: 'gallery', label: 'Gallery', numeral: '04' },
  { id: 'floating', label: 'Floating', numeral: '05' },
  { id: 'finale', label: 'Finale', numeral: '06' },
]

export const DEPTH_LAYER_SPECS = [
  {
    id: 'far',
    label: 'Far Plane',
    speed: '0.22x',
    zRange: '-480m',
    summary:
      'Atmospheric mountain silhouettes and distant nebulae anchor the visual field with calm, unhurried drift.',
  },
  {
    id: 'mid',
    label: 'Mid Plane',
    speed: '0.58x',
    zRange: '-140m',
    summary:
      'Monumental architectural canyons and light shafts bridge foreground motion and deep horizon stillness.',
  },
  {
    id: 'near',
    label: 'Near Plane',
    speed: '1.35x',
    zRange: '+95m',
    summary:
      'Refractive telemetry markers and floating crystalline shards accelerate smoothly past the viewer.',
  },
] as const

export const PERSPECTIVE_METRICS = [
  { value: 3.4, suffix: 'x', label: 'Differential Layer Velocity', decimals: 1 },
  { value: 60, suffix: ' FPS', label: 'GPU Composited Cadence', decimals: 0 },
  { value: 14, suffix: '+', label: 'Synchronized Depth Planes', decimals: 0 },
  { value: 180, suffix: '°', label: 'Panoramic Field Span', decimals: 0 },
] as const

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'solaris-ridge',
    index: '01',
    title: 'Solaris Ridge',
    dimension: 'Nature',
    subtitle: 'Bioluminescent Glacier Vault',
    description:
      'Sub-zero crystal caverns humming with aurora refraction above an untouched alpine ridge.',
    coordinates: '68.42° N · 17.88° E',
    depthRatio: '1.25x',
    image: gallery01Img,
    alt: 'Bioluminescent blue crystalline ice cavern overlooking a twilight glacier under aurora streaks',
    gridClass: 'md:col-span-7',
    aspectClass: 'aspect-[4/3] md:aspect-[16/11]',
    parallaxOffset: -36,
    accentColor: '#38bdf8',
  },
  {
    id: 'obsidian-monolith',
    index: '02',
    title: 'Obsidian Monolith',
    dimension: 'Architecture',
    subtitle: 'Luminous Halo Over Basalt Dunes',
    description:
      'Black volcanic ridges crowned by a suspended geometric ring radiating amber and cyan twilight.',
    coordinates: '24.71° S · 15.92° E',
    depthRatio: '0.92x',
    image: gallery02Img,
    alt: 'Minimalist black volcanic desert dunes beneath a hovering luminous circular halo at twilight',
    gridClass: 'md:col-span-5 md:mt-14',
    aspectClass: 'aspect-[4/3] md:aspect-[4/5]',
    parallaxOffset: 44,
    accentColor: '#f59e0b',
  },
  {
    id: 'orbital-drift',
    index: '03',
    title: 'Orbital Drift',
    dimension: 'Space',
    subtitle: 'High-Altitude Nebula Observatory',
    description:
      'An architectural glass terrace suspended silently above violet cosmic dust clouds.',
    coordinates: 'LEO +420 KM · SECTOR 09',
    depthRatio: '1.40x',
    image: gallery03Img,
    alt: 'Dark minimalist glass observatory deck overlooking a violet and electric blue cosmic nebula',
    gridClass: 'md:col-span-5',
    aspectClass: 'aspect-[3/4]',
    parallaxOffset: -42,
    accentColor: '#8b5cf6',
  },
  {
    id: 'cybernetic-canopy',
    index: '04',
    title: 'Cybernetic Canopy',
    dimension: 'Nature',
    subtitle: 'Photonic Filaments in Ancient Mist',
    description:
      'Towering twilight redwoods interlaced with silent vertical threads of electric light.',
    coordinates: '41.80° N · 124.14° W',
    depthRatio: '1.15x',
    image: gallery04Img,
    alt: 'Misty ancient forest silhouettes illuminated by vertical threads of electric blue and violet light',
    gridClass: 'md:col-span-7 md:-mt-10',
    aspectClass: 'aspect-[4/3] md:aspect-[16/10]',
    parallaxOffset: 38,
    accentColor: '#38bdf8',
  },
  {
    id: 'aether-cascade',
    index: '05',
    title: 'Aether Cascade',
    dimension: 'Imagination',
    subtitle: 'Suspended Basalt Archipelago',
    description:
      'Gravity-defying stone islands drifting through indigo clouds as luminous mist spills into the void.',
    coordinates: '00.00° AETHER · ALT 9.4 KM',
    depthRatio: '1.30x',
    image: gallery05Img,
    alt: 'Floating dark basalt islands suspended in indigo twilight clouds with luminous cascading mist',
    gridClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
    parallaxOffset: -30,
    accentColor: '#8b5cf6',
  },
  {
    id: 'chronos-prism',
    index: '06',
    title: 'Chronos Prism',
    dimension: 'Architecture',
    subtitle: 'Refracted Spectrum Study',
    description:
      'Smoked obsidian glass monoliths splitting silent beams of electric blue and warm gold.',
    coordinates: 'OPTIC LAB · PLANE 06',
    depthRatio: '1.08x',
    image: gallery06Img,
    alt: 'Suspended dark smoked-glass prisms refracting electric blue, violet, and warm gold light beams',
    gridClass: 'md:col-span-5 md:mt-12',
    aspectClass: 'aspect-square',
    parallaxOffset: 42,
    accentColor: '#f59e0b',
  },
]

export function scrollToSection(id: SectionId): void {
  const target = document.getElementById(id)
  if (!target) {
    return
  }
  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  target.scrollIntoView({
    behavior: prefersReduced ? 'auto' : 'smooth',
    block: 'start',
  })
}
