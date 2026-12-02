export interface SProductFeatureImage {
  src: string
  alt: string
  width?: number
  height?: number
}

export interface SProductFeatureItem {
  id: string | number
  title: string
  description: string
  image: SProductFeatureImage
}

export interface SProductSpecification {
  id: string | number
  label: string
  value: string
}

export interface SProductFeatureTab {
  value: string
  label: string
  features: readonly SProductFeatureItem[]
}

export interface SProductFeaturesSection {
  title: string
  description?: string
  headingLevel?: 2 | 3 | 4 | 5
}

export type SProductFeaturesProps = SProductFeaturesSection & (
  | { variant: 'intro' | 'wide'; features: readonly SProductFeatureItem[] }
  | { variant: 'specs'; specs: readonly SProductSpecification[]; image?: SProductFeatureImage }
  | { variant: 'tabs'; tabs: readonly SProductFeatureTab[] }
)
