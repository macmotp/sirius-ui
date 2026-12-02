import assert from 'node:assert/strict'
import { test } from 'node:test'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { mountComponent } from '../../vue/tests/renderer.mjs'
import { SOrderDetails, SOrderHistory } from '../dist/index.js'

const order = {
  orderNumber: 'AC-1049',
  placedAt: { label: 'Nov 28, 2026', datetime: '2026-11-28' },
  items: [
    { id: 'pack', name: 'Trailhead Daypack', quantity: 1, unitPrice: '$96.00', lineTotal: '$96.00', imageSrc: '/pack.webp', imageAlt: 'Moss daypack' },
    { id: 'bottle', name: 'Ridge Bottle', quantity: 2, unitPrice: '$34.00', lineTotal: '$68.00', imageSrc: '/bottle.webp', imageAlt: 'Orange bottle' },
  ],
  delivery: { status: 'shipped', tracking: { number: 'ACME-1049', href: '/tracking/ACME-1049' } },
  summary: { subtotal: '$164.00', adjustments: [{ id: 'shipping', label: 'Shipping', amount: '$6.00' }], total: '$170.00' },
}

test('order details render one progress bar and one current stage across all purchased items', async () => {
  for (const [status, label, value] of [
    ['placed', 'Order placed', 1],
    ['processing', 'Processing', 2],
    ['shipped', 'Shipped', 3],
    ['delivered', 'Delivered', 4],
  ]) {
    const html = await renderToString(h(SOrderDetails, { ...order, delivery: { ...order.delivery, status } }))
    assert.equal(html.match(/role="progressbar"/g)?.length, 1)
    assert.match(html, new RegExp(`aria-valuenow="${value}" aria-valuetext="${label}, step ${value} of 4"`))
    assert.equal(html.match(/aria-current="step"/g)?.length, 1)
    assert.match(html, /Trailhead Daypack/)
    assert.match(html, /Ridge Bottle/)
    assert.match(html, /Qty 2/)
    assert.match(html, /href="\/tracking\/ACME-1049"/)
    assert.doesNotMatch(html, /<select\b|data-cart-remove/)
  }
})

const historyEntry = {
  orderNumber: order.orderNumber,
  placedAt: order.placedAt,
  status: { label: 'Delivered', color: 'success', date: { label: 'Dec 1, 2026', datetime: '2026-12-01' } },
  total: order.summary.total,
  detailsHref: '/orders/AC-1049',
  invoice: { href: '/receipts/AC-1049.pdf', label: 'Download receipt', download: 'AC-1049.pdf' },
  items: [
    { ...order.items[0], buyAgain: true, similarHref: '/collections/packs' },
    order.items[1],
  ],
}

test('order history renders order-specific destinations and optional item actions', async () => {
  const html = await renderToString(h(SOrderHistory, {
    orders: [historyEntry, { ...historyEntry, orderNumber: 'AC-1032', detailsHref: '/orders/AC-1032', invoice: undefined }],
  }))
  assert.match(html, /href="\/orders\/AC-1049"/)
  assert.match(html, /href="\/orders\/AC-1032"/)
  assert.match(html, /download="AC-1049.pdf"/)
  assert.match(html, /<time datetime="2026-12-01"/)
  assert.match(html, /href="\/collections\/packs"/)
  assert.doesNotMatch(html, /Buy again: Ridge Bottle/)
  const orderHeadingIds = [...html.matchAll(/<section aria-labelledby="([^"]+)"/g)].map(match => match[1])
  assert.equal(new Set(orderHeadingIds).size, 2)
  const empty = await renderToString(h(SOrderHistory, { orders: [] }))
  assert.match(empty, /You haven’t placed any orders yet/)
})

test('buy again emits both the order number and purchased line ID', () => {
  const calls = []
  const view = mountComponent(SOrderHistory, {
    orders: [historyEntry],
    onBuyAgain: (...args) => calls.push(args),
  })
  function findButton(node) {
    if (node.type === 'button' && node.props['aria-label'] === 'Buy again: Trailhead Daypack') return node
    return node.children.map(findButton).find(Boolean)
  }
  try {
    findButton(view.element).props.onClick({})
    assert.deepEqual(calls, [['AC-1049', 'pack']])
  } finally {
    view.unmount()
  }
})
