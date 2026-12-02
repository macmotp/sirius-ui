import type { SCategoryFilterGroup, SProductListItem } from '@macmotp/sirius-ui-ecommerce'
import { demoCategories } from './categoryPreviewExamples'
import { productListExamples } from './productListExamples'
import { productHref } from '../routes'
import { daypackPriceCents } from './demoDaypack'

const priceBands = [
  { value: 'price:under-30', label: 'Under $30', limit: 3000 },
  { value: 'price:under-75', label: '$30 to under $75', limit: 7500 },
  { value: 'price:75-plus', label: '$75 and up', limit: Infinity },
]

export const filterGroups: SCategoryFilterGroup[] = [
  {
    id: 'collection', label: 'Collection',
    options: demoCategories.map(category => ({ value: `collection:${category.id}`, label: category.name })),
  },
  { id: 'price', label: 'Price', options: priceBands },
  {
    id: 'availability', label: 'Availability',
    options: [
      { value: 'stock:ready', label: 'In stock' },
      { value: 'stock:later', label: 'Ships later' },
    ],
  },
]

const unitCents: Readonly<Record<string, number>> = {
  daypack: daypackPriceCents, bottle: 3400, pouch: 2400, 'dry-sack': 2800, lantern: 4800,
  shell: 14800, overshirt: 9200, vest: 8600, socks: 1800, cup: 2600, strap: 900, 'seat-pad': 1600,
}
const shipsLater = new Set(['lantern', 'shell'])

interface CatalogItem {
  product: SProductListItem
  cents: number
  facets: readonly string[]
  category: (typeof demoCategories)[number] | undefined
  shipsLater: boolean
}

const products = new Map(productListExamples.flatMap(example => example.products.map(product => [product.id, product] as const)))
const catalog = Object.entries(unitCents).flatMap<CatalogItem>(([id, cents]) => {
  const product = products.get(id)
  const price = priceBands.find(band => cents < band.limit)
  if (!product || !price) return []

  const collections = demoCategories.filter(category => category.productIds.includes(id))
  return [{
    product: { ...product, href: productHref(id) },
    cents,
    category: collections[0],
    shipsLater: shipsLater.has(id),
    facets: [price.value, shipsLater.has(id) ? 'stock:later' : 'stock:ready', ...collections.map(category => `collection:${category.id}`)],
  }]
})

export const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

export function catalogItem(id: string | undefined) {
  return catalog.find(item => item.product.id === id)
}

export function filterCatalog(values: readonly string[], sort: string, categoryId?: string) {
  const activeGroups = filterGroups
    .map(group => group.options.filter(option => values.includes(option.value)))
    .filter(options => options.length)
  const matches = catalog.filter(item =>
    (!categoryId || item.facets.includes(`collection:${categoryId}`)) &&
    activeGroups.every(options => options.some(option => item.facets.includes(option.value))),
  )

  if (sort === 'price-asc') matches.sort((a, b) => a.cents - b.cents)
  if (sort === 'price-desc') matches.sort((a, b) => b.cents - a.cents)
  return matches.map(item => item.product)
}
