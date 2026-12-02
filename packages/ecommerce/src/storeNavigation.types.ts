export interface SStoreNavigationLink {
  label: string
  href: string
}

export interface SStoreNavigationFeature extends SStoreNavigationLink {
  image: { src: string; alt: string; width?: number; height?: number }
}

export interface SStoreNavigationSection {
  id: string
  label: string
  links: readonly SStoreNavigationLink[]
}

export interface SStoreNavigationGroup {
  id: string
  label: string
  sections: readonly SStoreNavigationSection[]
  featured?: SStoreNavigationFeature | readonly SStoreNavigationFeature[]
}

export interface SStoreNavigationProps {
  brand: SStoreNavigationLink
  groups?: readonly SStoreNavigationGroup[]
  links?: readonly SStoreNavigationLink[]
  navigationLabel?: string
  currentHref?: string
}

export type SStoreNavigationSource = 'desktop' | 'drawer'
