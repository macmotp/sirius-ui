import type { SProductImage, SProductOverviewProps } from './productOverview.types'

export interface SProductQuickviewProps extends Pick<SProductOverviewProps,
  'title' | 'price' | 'originalPrice' | 'promotion' | 'description' | 'colors' | 'sizes' | 'rating' | 'addLabel' | 'addDisabled' | 'adding'
> {
  image: Pick<SProductImage, 'src' | 'alt' | 'width' | 'height'>
  detailsHref?: string
  availability?: { label: string; color: 'success' | 'warning' | 'danger' }
}
