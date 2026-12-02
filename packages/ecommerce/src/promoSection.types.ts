export type SPromoSectionVariant = 'fade' | 'banner' | 'overlap' | 'split'

export interface SPromoImage {
  src: string
  alt: string
  width?: number
  height?: number
}

export interface SPromoLink {
  label: string
  href: string
}

export interface SPromoTestimonial {
  id: string
  quote: string
  attribution: string
}

export interface SPromoCollection extends SPromoLink {
  id: string
  image: SPromoImage
  description?: string
}

export interface SPromoOffer extends SPromoLink {
  id: string
  description?: string
}

export interface SPromoSectionProps {
  title: string
  description?: string
  variant?: SPromoSectionVariant
  headingLevel?: 2 | 3 | 4 | 5
  action: SPromoLink
  image: SPromoImage
  testimonials?: readonly SPromoTestimonial[]
  testimonialsLabel?: string
  collections?: readonly SPromoCollection[]
  collectionsLabel?: string
  offers?: readonly SPromoOffer[]
  offersLabel?: string
}
