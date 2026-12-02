import type { SOrderDetailsProps, SOrderHistoryEntry, SOrderStatus } from '@macmotp/sirius-ui-ecommerce'
import { categoryHash, orderDetailsHref, resolveProductId } from '../routes'
import { catalogItem } from './categoryFilterCatalog'

export type DemoOrder = SOrderDetailsProps & { deliveredAt?: SOrderDetailsProps['placedAt'] }

const orderDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })
const sampleAddress = ['Jamie Rivera', '28 Cascade Lane', 'Bend, OR 97702', 'United States']
const statusBadges = {
  placed: { label: 'Order placed', color: 'primary' },
  processing: { label: 'Processing', color: 'warning' },
  shipped: { label: 'Shipped', color: 'primary' },
  delivered: { label: 'Delivered', color: 'success' },
} satisfies Record<SOrderStatus, SOrderHistoryEntry['status']>

export function demoOrderDate(date: Date): SOrderDetailsProps['placedAt'] {
  return { label: orderDate.format(date), datetime: date.toISOString() }
}

export function finalizeDemoSummary(summary: SOrderDetailsProps['summary']): SOrderDetailsProps['summary'] {
  return {
    ...summary,
    adjustments: summary.adjustments?.map(adjustment => ({
      ...adjustment,
      label: adjustment.label.replace(/^Estimated /, '').replace(/^./, letter => letter.toUpperCase()),
    })),
  }
}

export function demoReceiptHref(order: SOrderDetailsProps) {
  const lines = [
    'Acme Shop demo receipt',
    `Order ${order.orderNumber}`,
    order.placedAt.label,
    '',
    ...order.items.map(item => `${item.name} × ${item.quantity}  ${item.lineTotal}`),
    '',
    `Subtotal: ${order.summary.subtotal}`,
    ...(order.summary.adjustments ?? []).map(adjustment => `${adjustment.label}: ${adjustment.amount}`),
    `Total: ${order.summary.total}`,
    '',
    'No payment was collected.',
  ]
  return `data:text/plain;charset=utf-8,${encodeURIComponent(lines.join('\n'))}`
}

export function sampleOrders(items: DemoOrder['items'], summary: DemoOrder['summary']): DemoOrder[] {
  const latest: DemoOrder = {
    orderNumber: 'AC-1048',
    placedAt: demoOrderDate(new Date('2026-11-28T12:00:00Z')),
    items,
    summary: finalizeDemoSummary(summary),
    delivery: {
      status: 'shipped',
      method: 'Standard delivery',
      estimate: '4–7 business days',
      address: sampleAddress,
      email: 'jamie@example.com',
      tracking: { number: 'ACME-DEMO-1048' },
    },
    billingAddress: sampleAddress,
    paymentMethod: 'Demo card ending in 4242',
  }
  const earlierItem = items.find(item => item.id === 'lantern')
  if (!earlierItem) return [latest]

  return [
    latest,
    {
      ...latest,
      orderNumber: 'AC-1032',
      placedAt: demoOrderDate(new Date('2026-11-12T12:00:00Z')),
      deliveredAt: demoOrderDate(new Date('2026-11-17T12:00:00Z')),
      items: [earlierItem],
      summary: { subtotal: earlierItem.lineTotal, total: earlierItem.lineTotal },
      delivery: {
        ...latest.delivery,
        status: 'delivered',
        estimate: undefined,
        tracking: { number: 'ACME-DEMO-1032' },
      },
    },
  ]
}

export function orderHistoryEntry(order: DemoOrder): SOrderHistoryEntry {
  return {
    orderNumber: order.orderNumber,
    placedAt: order.placedAt,
    status: { ...statusBadges[order.delivery.status], date: order.deliveredAt },
    total: order.summary.total,
    detailsHref: orderDetailsHref(order.orderNumber),
    invoice: {
      href: demoReceiptHref(order),
      label: 'Download receipt',
      download: `${order.orderNumber}-receipt.txt`,
    },
    items: order.items.map(item => ({
      ...item,
      buyAgain: true,
      similarHref: catalogItem(resolveProductId(item.href ?? ''))?.category?.href ?? categoryHash,
    })),
  }
}
