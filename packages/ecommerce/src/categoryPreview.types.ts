export type SCategoryPreviewVariant = 'image-background' | 'overlay' | 'inline' | 'split'

export interface SCategoryPreviewItem {
  id: string | number
  name: string
  href: string
  imageSrc: string
  imageAlt: string
  description?: string
}

export interface SCategoryPreviewProps {
  title: string
  categories: readonly SCategoryPreviewItem[]
  variant?: SCategoryPreviewVariant
  headingLevel?: 1 | 2 | 3 | 4 | 5
  browse?: { label: string; href: string }
}
