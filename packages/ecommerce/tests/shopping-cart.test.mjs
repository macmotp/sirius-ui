import assert from 'node:assert/strict'
import { test } from 'node:test'
import { h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { mountComponent } from '../../vue/tests/renderer.mjs'
import { SCheckoutSummary, SShoppingCart, SShoppingCartDrawer } from '../dist/index.js'

const item = {
  id: 'pack-moss',
  name: 'Trailhead Daypack',
  details: 'Moss · 22 L',
  imageSrc: '/pack.webp',
  imageAlt: 'Moss daypack',
  quantity: 2,
  quantityOptions: [1, 2, 3],
  unitPrice: '$96.00',
  lineTotal: '$192.00',
}
const summary = { subtotal: '$192.00', total: '$198.00', adjustments: [{ id: 'delivery', label: 'Delivery', amount: '$6.00' }] }

test('the checkout summary renders the current cart and leaves submission to its form', async () => {
  const html = await renderToString(h(SCheckoutSummary, { items: [item], summary }, {
    actions: () => h('button', { type: 'submit' }, 'Confirm demo order'),
  }))
  assert.match(html, /<aside aria-labelledby="[^\"]+"/)
  assert.match(html, /aria-label="Quantity for Trailhead Daypack Moss · 22 L"/)
  assert.match(html, /Order total/)
  assert.match(html, /\$198\.00/)
  assert.match(html, /<button type="submit">Confirm demo order<\/button>/)
  assert.doesNotMatch(html, /<form\b/)
})

function find(node, predicate) {
  if (predicate(node)) return node
  for (const child of node.children) {
    const match = find(child, predicate)
    if (match) return match
  }
}

test('the cart page renders formatted estimates and the drawer is a named right-side dialog', async () => {
  const page = await renderToString(h(SShoppingCart, { items: [item], summary, continueHref: '/shop' }))
  assert.match(page, /Order summary/)
  assert.match(page, /Delivery/)
  assert.match(page, /\$198\.00/)
  assert.match(page, /href="\/shop"/)
  assert.match(page, /aria-label="Quantity for Trailhead Daypack Moss · 22 L"/)

  const drawer = await renderToString(h(SShoppingCartDrawer, { open: true, items: [item], summary: { subtotal: summary.subtotal } }))
  assert.match(drawer, /<dialog[^>]+data-side="right"/)
  const titleId = drawer.match(/aria-labelledby="([^"]+)"/)?.[1]
  assert.ok(titleId)
  assert.match(drawer.replace(/<!--.*?-->/g, ''), new RegExp(`<h2 id="${titleId}"[^>]*>Shopping cart</h2>`))
  assert.match(drawer, /Continue shopping/)

  const empty = await renderToString(h(SShoppingCart, { items: [], summary: { subtotal: '$0.00' } }))
  assert.match(empty, /Your cart is empty\./)
  assert.match(empty, /<button[^>]*\sdisabled(?:\s|>)[^>]*>[^]*?Checkout/)
})

for (const Component of [SShoppingCart, SShoppingCartDrawer]) {
  test(`${Component.__name} emits controlled line changes and checkout actions`, async () => {
    const actions = []
    const props = {
      items: [item],
      summary,
      onQuantityChange: (id, quantity) => actions.push(['quantity', id, quantity]),
      onRemove: id => actions.push(['remove', id]),
      onCheckout: () => actions.push(['checkout']),
    }
    const drawer = Component === SShoppingCartDrawer
    const view = mountComponent(Component, drawer ? { ...props, open: false } : props)
    try {
      if (drawer) {
        view.element.showModal = () => { view.element.open = true }
        view.element.close = () => { view.element.open = false }
        view.state.value = { ...props, open: true }
        await nextTick()
      }

      const select = find(view.element, node => node.type === 'select')
      assert.equal(select.value, '2')
      select.value = '3'
      select.listeners.change()

      const remove = find(view.element, node => Object.hasOwn(node.props, 'data-cart-remove'))
      remove.ownerDocument = {}
      remove.props.onClick({ currentTarget: remove })
      const checkout = find(view.element, node => node.type === 'button' && find(node, child => child.text === 'Checkout'))
      checkout.props.onClick({})
      await nextTick()
      assert.deepEqual(actions, [['quantity', item.id, 3], ['remove', item.id], ['checkout']])

      view.state.value = { ...view.state.value, items: [] }
      await nextTick()
      assert.equal(find(view.element, node => node.type === 'select'), undefined)
      const disabled = find(view.element, node => node.type === 'button' && find(node, child => child.text === 'Checkout'))
      assert.equal(disabled.props.disabled, true)
    } finally {
      view.unmount()
    }
  })
}
