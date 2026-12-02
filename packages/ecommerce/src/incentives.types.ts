import type { SPromoImage } from './promoSection.types'

export type SIncentivesVariant = 'with-image' | 'with-header' | 'simple'

export interface SIncentiveItem {
  id: string
  title: string
  description?: string
  icon: string
}

export interface SIncentivesProps {
  items: readonly SIncentiveItem[]
  variant?: SIncentivesVariant
  title?: string
  description?: string
  image?: SPromoImage
  headingLevel?: 2 | 3 | 4 | 5
}
