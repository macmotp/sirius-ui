export type SProductListVariant = 'inline' | 'tall' | 'compact' | 'detailed'

export interface SProductListItem {
  id: string | number
  name: string
  price: string
  imageSrc: string
  imageAlt: string
  href?: string
  subtitle?: string
  description?: string
  options?: string
}

export interface SProductListProps {
  title: string
  products: readonly SProductListItem[]
  variant?: SProductListVariant
  headingLevel?: 1 | 2 | 3 | 4 | 5
  collection?: { label: string; href: string }
  emptyLabel?: string
}
