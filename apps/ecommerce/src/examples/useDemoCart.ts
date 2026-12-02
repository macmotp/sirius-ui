import { computed, inject, shallowRef, type InjectionKey } from 'vue'
import type { SShoppingCartItem, SShoppingCartSummary } from '@macmotp/sirius-ui-ecommerce'
import { productHref } from '../routes'
import { catalogItem } from './categoryFilterCatalog'
import { daypackPriceCents } from './demoDaypack'

type DemoCartLine = Omit<SShoppingCartItem, 'quantityOptions' | 'unitPrice' | 'lineTotal'> & { unitCents: number }

const images = `${import.meta.env.BASE_URL}images`
const quantities = [1, 2, 3, 4, 5, 6, 7, 8]
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const inStock = { label: 'In stock', color: 'success' } as const

export function money(cents: number) {
  return currency.format(cents / 100)
}

export const standardShippingCents = 600

function daypack(color: string, size: string): DemoCartLine {
  return {
    id: `daypack-${color}-${size}`,
    name: 'Trailhead Daypack',
    details: `${color} · ${size}`,
    href: productHref('daypack'),
    imageSrc: `${images}/trailhead-front.webp`,
    imageAlt: 'Trailhead Daypack shown in Moss',
    unitCents: daypackPriceCents,
    quantity: 1,
    availability: inStock,
  }
}

function catalogLine(id: string, quantity = 1): DemoCartLine | undefined {
  const item = catalogItem(id)
  if (!item || id === 'daypack') return undefined
  const { name, subtitle, href, imageSrc, imageAlt } = item.product
  return {
    id, name, details: subtitle, href, imageSrc, imageAlt, quantity, unitCents: item.cents,
    availability: item.shipsLater ? { label: 'Ships in 5–7 days', color: 'warning' } : inStock,
  }
}

export function createDemoCart() {
  const lines = shallowRef<DemoCartLine[]>([
    daypack('Moss', '22 L'),
    ...[catalogLine('bottle', 2), catalogLine('lantern')].filter(item => item !== undefined),
  ])
  const catalog = new Map(lines.value.map(line => [line.id, line]))

  const items = computed<SShoppingCartItem[]>(() => lines.value.map(({ unitCents, ...line }) => ({
    ...line,
    quantityOptions: quantities,
    unitPrice: money(unitCents),
    lineTotal: money(unitCents * line.quantity),
  })))
  const count = computed(() => lines.value.reduce((sum, line) => sum + line.quantity, 0))
  const subtotal = computed(() => lines.value.reduce((sum, line) => sum + line.unitCents * line.quantity, 0))
  function estimateOrder(shippingCents: number): SShoppingCartSummary & { total: string } {
    const shipping = subtotal.value ? shippingCents : 0
    const tax = Math.round(subtotal.value * 0.08)
    return {
      subtotal: money(subtotal.value),
      adjustments: [
        { id: 'shipping', label: 'Estimated shipping', amount: money(shipping) },
        { id: 'tax', label: 'Estimated tax', amount: money(tax) },
      ],
      total: money(subtotal.value + shipping + tax),
    }
  }
  const pageSummary = computed(() => estimateOrder(standardShippingCents))
  const drawerSummary = computed<SShoppingCartSummary>(() => ({
    subtotal: money(subtotal.value),
    note: 'See shipping and tax estimates in the full cart.',
  }))

  function changeQuantity(id: SShoppingCartItem['id'], quantity: number) {
    if (!quantities.includes(quantity)) return
    lines.value = lines.value.map(line => line.id === id ? { ...line, quantity } : line)
  }

  function remove(id: SShoppingCartItem['id']) {
    lines.value = lines.value.filter(line => line.id !== id)
  }

  function clear() {
    lines.value = []
  }

  function addLine(item: DemoCartLine) {
    const existing = lines.value.find(line => line.id === item.id)
    if (!existing) {
      lines.value = [...lines.value, { ...item, quantity: 1 }]
      return true
    }
    const quantity = existing.quantity + 1
    if (!quantities.includes(quantity)) return false
    changeQuantity(item.id, quantity)
    return true
  }

  function addDaypack(color: string, size: string) {
    const item = daypack(color, size)
    catalog.set(item.id, item)
    return addLine(item)
  }

  function buyAgain(itemId: SShoppingCartItem['id']) {
    const item = catalog.get(itemId)
    return item ? addLine(item) : false
  }

  function addProduct(id: string) {
    const item = catalogLine(id)
    if (!item) return false
    catalog.set(id, item)
    return addLine(item)
  }

  return { items, count, pageSummary, drawerSummary, estimateOrder, changeQuantity, remove, clear, addDaypack, addProduct, buyAgain }
}

export const demoCartKey: InjectionKey<ReturnType<typeof createDemoCart>> = Symbol('demo cart')

export function useDemoCart() {
  const cart = inject(demoCartKey)
  if (!cart) throw new Error('The Acme Shop cart must be provided by the app.')
  return cart
}
