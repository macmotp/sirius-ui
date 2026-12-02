import type { SAccordionItem, SImageGalleryItem } from '@macmotp/sirius-ui-vue'

export interface SProductImage extends SImageGalleryItem {
  zoomSrc?: string
}

export interface SProductSize {
  id: string
  label: string
  disabled?: boolean
}

export interface SProductColor extends SProductSize {
  swatch: string
}

export interface SProductRating {
  average: number
  count: number
  href?: string
}

export interface SProductDetail extends SAccordionItem {
  items?: readonly string[]
}

export interface SProductSelection {
  color: string
  size: string
}

export type SProductShareChannel = 'facebook' | 'instagram'

export interface SProductReview {
  id: string | number
  author: string
  avatarSrc?: string
  date: string
  datetime: string
  rating: number
  content: string
}

export interface SProductReviewsProps {
  reviews: readonly SProductReview[]
  title?: string
  headingLevel?: 1 | 2 | 3 | 4 | 5
}

export interface SProductOverviewProps {
  title: string
  price: string
  originalPrice?: string
  promotion?: string
  description?: string
  images: readonly SProductImage[]
  colors?: readonly SProductColor[]
  sizes?: readonly SProductSize[]
  rating?: SProductRating
  details?: readonly SProductDetail[]
  defaultOpenDetails?: readonly string[]
  headingLevel?: 1 | 2 | 3 | 4 | 5
  addLabel?: string
  addDisabled?: boolean
  adding?: boolean
  sizeGuideHref?: string
  shareLinks?: Partial<Record<SProductShareChannel, string | null>>
}
