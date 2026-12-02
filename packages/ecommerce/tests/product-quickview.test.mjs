import assert from 'node:assert/strict'
import { test } from 'node:test'
import { h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { mountComponent } from '../../vue/tests/renderer.mjs'
import { SProductList, SProductQuickview } from '../dist/index.js'

const product = {
  title: 'Trail Pack',
  price: '$96',
  image: { src: '/trail-pack.webp', alt: 'Moss daypack' },
  sizes: [{ id: 'small', label: '16 L' }, { id: 'large', label: '28 L', disabled: true }],
  detailsHref: '/packs/trail',
}

function find(node, predicate) {
  if (predicate(node)) return node
  for (const child of node.children) {
    const match = find(child, predicate)
    if (match) return match
  }
}

test('quickview names its dialog and provides a native details link', async () => {
  const html = await renderToString(h(SProductQuickview, { ...product, open: true }))
  const title = html.match(/<dialog[^>]+aria-labelledby="([^"]+)"/)?.[1]
  assert.ok(title)
  assert.match(html, new RegExp(`<h2 id="${title}"[^>]*>[^]*?Trail Pack`))
  assert.match(html, /<img[^>]+alt="Moss daypack"/)
  assert.match(html, /<a[^>]+href="\/packs\/trail"/)

  const list = await renderToString(h(SProductList, {
    title: 'Packs',
    products: [{ id: 'trail', name: product.title, price: product.price, href: product.detailsHref, imageSrc: product.image.src, imageAlt: product.image.alt }],
  }, { actions: ({ product: item }) => h('button', { 'aria-label': `Quick view ${item.name}` }, 'Quick view') }))
  assert.match(list, /<\/a><\/h3>[^]*?<button aria-label="Quick view Trail Pack"/)
})

test('quickview submits only enabled selections and leaves the modal open for app feedback', async () => {
  const additions = []
  const view = mountComponent(SProductQuickview, { ...product, open: false, onAdd: selection => additions.push(selection) })
  const dialog = view.element
  dialog.showModal = () => { dialog.open = true }
  dialog.close = () => { dialog.open = false }
  try {
    view.state.value = { ...view.state.value, open: true, size: 'large' }
    await nextTick()
    const form = find(dialog, node => node.type === 'form')
    form.props.onSubmit({ preventDefault() {} })
    assert.deepEqual(additions, [])

    view.state.value = { ...view.state.value, size: 'small' }
    await nextTick()
    form.props.onSubmit({ preventDefault() {} })
    assert.deepEqual(additions, [{ color: '', size: 'small' }])
    assert.equal(dialog.open, true)

    view.state.value = { ...view.state.value, adding: true }
    await nextTick()
    form.props.onSubmit({ preventDefault() {} })
    assert.equal(additions.length, 1)
  } finally {
    view.unmount()
  }
})
