import type { SProductImage, SProductReview, SProductSelection } from '@macmotp/sirius-ui-ecommerce'
import { reviewsHash } from '../routes'

export function imageSrc(view: string) {
  return `${import.meta.env.BASE_URL}images/trailhead-${view}.webp`
}

const images: SProductImage[] = [
  { id: 'front', label: 'Front view', caption: 'Front view · Shown in Moss', alt: 'Front of the moss-green Trailhead Daypack', src: imageSrc('front') },
  { id: 'side', label: 'Side view', alt: 'Trailhead Daypack from an angle, showing the side pocket and buckles', src: imageSrc('side') },
  { id: 'back', label: 'Back view', alt: 'Back of the Trailhead Daypack with padded shoulder straps', src: imageSrc('back') },
  { id: 'detail', label: 'Fabric detail', alt: 'Close-up of the ripstop fabric and front zipper', src: imageSrc('detail') },
]

export const daypackReviews: SProductReview[] = [
  { id: 1, author: 'Nina Tan', rating: 5, datetime: '2026-11-23', date: '23 November 2026', content: 'The 16 L fits under my desk and still holds everything for my commute. The front pocket makes it easy to grab my keys without unpacking the bag.' },
  { id: 2, author: 'Sam Lee', rating: 5, datetime: '2026-11-16', date: '16 November 2026', content: 'The side straps kept the bag compact on a weekend hike, even after I took out my jacket. The padded back was comfortable in the heat.' },
  { id: 3, author: 'Ellis Wong', rating: 4, datetime: '2026-11-09', date: '9 November 2026', content: 'Comfortable all day and the 22 L fits a lunch box and a change of clothes. I’d like a second pocket inside for smaller items.' },
]

export const demoDaypack = {
  title: 'Trailhead Daypack',
  price: '$96',
  originalPrice: '$120',
  promotion: '20% off',
  description: 'A weather-resistant everyday pack with a padded back panel and enough room for a change of clothes, lunch, and a layer. Take it from your weekday commute to a short weekend hike.',
  images,
  colors: [
    { id: 'moss', label: 'Moss', swatch: '#515740' },
    { id: 'sand', label: 'Sand', swatch: '#c9b49a' },
    { id: 'ink', label: 'Ink', swatch: '#353d47' },
  ],
  sizes: [
    { id: '16l', label: '16 L' },
    { id: '22l', label: '22 L' },
    { id: '28l', label: '28 L', disabled: true },
  ],
  rating: {
    average: daypackReviews.reduce((sum, review) => sum + review.rating, 0) / daypackReviews.length,
    count: daypackReviews.length,
    href: reviewsHash,
  },
}

export const daypackPriceCents = 9600
export const defaultDaypackSelection = { color: 'moss', size: '22l' }

export function daypackVariant(selection: SProductSelection) {
  const color = demoDaypack.colors.find(option => option.id === selection.color)?.label
  const size = demoDaypack.sizes.find(option => option.id === selection.size && !option.disabled)?.label
  return color && size ? { color, size } : undefined
}
