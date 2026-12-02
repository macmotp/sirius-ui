import type { SShoppingCartItem, SShoppingCartSummary } from './shoppingCart.types'

export type SOrderItem = Omit<SShoppingCartItem, 'quantityOptions' | 'availability'>
export type SOrderStatus = 'placed' | 'processing' | 'shipped' | 'delivered'

export interface SOrderDelivery {
  status: SOrderStatus
  method?: string
  estimate?: string
  address?: readonly string[]
  email?: string
  tracking?: { number: string; href?: string }
}

export interface SOrderDetailsProps {
  orderNumber: string
  placedAt: { label: string; datetime: string }
  items: readonly SOrderItem[]
  delivery: SOrderDelivery
  summary: SShoppingCartSummary & { total: string }
  billingAddress?: readonly string[]
  paymentMethod?: string
}

export interface SOrderHistoryItem extends SOrderItem {
  buyAgain?: boolean
  similarHref?: string
}

export interface SOrderHistoryEntry {
  orderNumber: string
  placedAt: SOrderDetailsProps['placedAt']
  status: {
    label: string
    color?: 'primary' | 'success' | 'warning' | 'danger'
    date?: SOrderDetailsProps['placedAt']
  }
  total: string
  detailsHref: string
  invoice?: { href: string; label?: string; download?: string }
  items: readonly SOrderHistoryItem[]
}

export interface SOrderHistoryProps {
  orders: readonly SOrderHistoryEntry[]
  emptyLabel?: string
  headingLevel?: 2 | 3 | 4 | 5
}
