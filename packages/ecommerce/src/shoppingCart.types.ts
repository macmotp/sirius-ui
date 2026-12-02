export interface SShoppingCartItem {
  id: string | number
  name: string
  href?: string
  imageSrc: string
  imageAlt: string
  details?: string
  quantity: number
  quantityOptions?: readonly number[]
  unitPrice: string
  lineTotal: string
  availability?: { label: string; color: 'success' | 'warning' | 'danger' }
}

export interface SShoppingCartSummary {
  subtotal: string
  adjustments?: readonly { id: string; label: string; amount: string }[]
  total?: string
  note?: string
}

interface SShoppingCartContentProps {
  items: readonly SShoppingCartItem[]
  summary: SShoppingCartSummary
  checkoutLabel?: string
  checkoutDisabled?: boolean
  checkoutLoading?: boolean
}

export interface SShoppingCartProps extends SShoppingCartContentProps {
  headingLevel?: 2 | 3 | 4 | 5
  continueHref?: string
}

export interface SShoppingCartDrawerProps extends SShoppingCartContentProps {
  title?: string
}

export interface SCheckoutSummaryProps {
  items: readonly SShoppingCartItem[]
  summary: SShoppingCartSummary
}

export type SShoppingCartEmits = {
  quantityChange: [id: SShoppingCartItem['id'], quantity: number]
  remove: [id: SShoppingCartItem['id']]
  checkout: []
}
