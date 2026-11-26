export interface SImageGalleryItem {
  id: string | number
  src: string
  alt: string
  label: string
  caption?: string
  width?: number
  height?: number
}
export interface SImageGalleryProps {
  images: readonly SImageGalleryItem[]
  variant?: 'featured' | 'grid'
  label?: string
  description?: string
  openLabel?: string
  previousLabel?: string
  nextLabel?: string
  closeLabel?: string
  emptyLabel?: string
  navigationLabel?: string
  formatPosition?: (position: number, total: number) => string
}
