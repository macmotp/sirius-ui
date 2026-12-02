import type { SCategoryPreviewItem, SCategoryPreviewVariant } from '@macmotp/sirius-ui-ecommerce'
import { categoryHref } from '../routes'

const images = `${import.meta.env.BASE_URL}images/categories`

interface DemoCategory extends SCategoryPreviewItem {
  id: string
  productIds: readonly string[]
}

const packs: DemoCategory = {
  id: 'packs',
  name: 'Packs & storage',
  href: categoryHref('packs'),
  imageSrc: `${images}/packs.webp`,
  imageAlt: 'Hiking packs resting on a granite ledge above a mountain valley',
  description: 'Carry a day’s worth of gear and keep the essentials within reach.',
  productIds: ['daypack', 'pouch', 'dry-sack'],
}

const layers: DemoCategory = {
  id: 'layers',
  name: 'Trail layers',
  href: categoryHref('layers'),
  imageSrc: `${images}/layers.webp`,
  imageAlt: 'An orange shell and navy overshirt laid over a cabin bench',
  description: 'Lightweight layers for exposed ridges and cool mornings.',
  productIds: ['shell', 'overshirt', 'vest'],
}

const essentials: DemoCategory = {
  id: 'essentials',
  name: 'Trail essentials',
  href: categoryHref('essentials'),
  imageSrc: `${images}/essentials.webp`,
  imageAlt: 'A bottle, metal cup, and folded socks on a slate rock by a creek',
  description: 'The small things you reach for on every walk.',
  productIds: ['bottle', 'cup', 'socks', 'strap'],
}

const campsite: DemoCategory = {
  id: 'campsite',
  name: 'At the campsite',
  href: categoryHref('campsite'),
  imageSrc: `${images}/campsite.webp`,
  imageAlt: 'A lit camping lantern near a canvas tent at dusk',
  description: 'Settle in after sunset with camp lighting, a dry place for spare layers, and a seat by the tent.',
  productIds: ['lantern', 'dry-sack', 'seat-pad'],
}

export const demoCategories = [packs, layers, essentials, campsite]

interface CategoryPreviewExample {
  value: SCategoryPreviewVariant
  label: string
  title: string
  categories: readonly DemoCategory[]
}

export const categoryPreviewExamples: CategoryPreviewExample[] = [
  { value: 'image-background', label: 'Image background', title: 'Gear by category', categories: [packs, layers, essentials] },
  { value: 'overlay', label: 'Overlay detail', title: 'Featured collection', categories: [campsite] },
  { value: 'inline', label: 'Inline', title: 'Explore the collections', categories: demoCategories },
  { value: 'split', label: 'Big split', title: 'On the trail and at camp', categories: [layers, campsite] },
]
