export type SectionId =
  | 'hero'
  | 'depth'
  | 'perspective'
  | 'gallery'
  | 'floating'
  | 'finale'

export type GalleryDimension =
  | 'All'
  | 'Nature'
  | 'Space'
  | 'Architecture'
  | 'Imagination'

export interface GalleryItem {
  id: string
  index: string
  title: string
  dimension: Exclude<GalleryDimension, 'All'>
  subtitle: string
  description: string
  coordinates: string
  depthRatio: string
  image: string
  alt: string
  gridClass: string
  aspectClass: string
  parallaxOffset: number
  accentColor: string
}

export interface NavigationItem {
  id: SectionId
  label: string
  numeral: string
}
