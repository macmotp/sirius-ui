import assert from 'node:assert/strict'
import { test } from 'node:test'
import { h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { SStoreNavigation } from '../dist/index.js'
import { mountComponent } from '../../vue/tests/renderer.mjs'
const brand = {label: 'Acme Shop', href: '/'}
const camp = {label: 'Tents', href: '/camp/tents'}
const groups = [
  {id: 'trail', label: 'Trail gear', sections: [{id: 'packs', label: 'Packs', links: [{label: 'Daypacks', href: '/trail/daypacks'}]}]},
  {id: 'camp', label: 'Camp gear', sections: [{id: 'shelter', label: 'Shelter', links: [camp]}]},
]
const links = [{label: 'Find gear', href: '/gear'}]
test('store navigation renders groups, the current link, and the cart action', async () => {
  const html = await renderToString(h(SStoreNavigation, {brand, groups, links, currentHref: '/gear'}, {actions: () => h('button', 'Cart')}))
  assert.match(html, /href="\/gear" aria-current="page"/)
  assert.match(html, /Open Store navigation/)
  assert.match(html, /Trail gear/)
  assert.match(html, /Camp gear/)
  assert.match(html, /<button>Cart<\/button>/)
})

function find(node, predicate) {
  if (predicate(node)) return node
  for (const child of node.children) {
    const result = find(child, predicate)
    if (result) return result
  }
}

test('the mobile drawer switches groups and closes on a normal link click', async () => {
  const selections = []
  const view = mountComponent(SStoreNavigation, {brand, groups, links, onSelect: (link, event, source) => selections.push([link.href, source])})
  try {
    const dialog = find(view.element, node => node.type === 'dialog')
    dialog.showModal = () => { dialog.open = true }
    dialog.close = () => { dialog.open = false }
    const trigger = find(view.element, node => node.props['aria-label'] === 'Open Store navigation')
    trigger.props.onClick({})
    await nextTick()
    assert.equal(dialog.open, true)
    const second = find(dialog, node => node.props.role === 'tab' && node.props['aria-selected'] === false)
    assert.ok(second)
    second.props.onClick({})
    await nextTick()
    const tent = find(dialog, node => node.props.href === camp.href)
    assert.ok(tent)
    tent.props.onClick({button: 0, ctrlKey: true})
    assert.deepEqual(selections, [])
    tent.props.onClick({button: 0})
    await nextTick()
    assert.deepEqual(selections, [[camp.href, 'drawer']])
    assert.equal(dialog.props['data-state'], 'closed')
  } finally {
    view.unmount()
  }
})

test('the desktop disclosure shows multiple featured collections and restores focus on Escape', async () => {
  const featured = ['/trail/daypacks', '/trail/layers'].map((href, index) => ({
    label: `Featured ${index + 1}`,
    href,
    image: {src: `/collection-${index + 1}.webp`, alt: ''},
  }))
  const view = mountComponent(SStoreNavigation, {brand, groups: [{...groups[0], featured}, groups[1]]})
  try {
    const group = find(view.element, node => node.props['data-store-navigation-group'] === 'trail')
    const trigger = find(group, node => node.type === 'button')
    const panel = find(group, node => node.props.id === trigger.props['aria-controls'])
    trigger.props.onClick({})
    await nextTick()
    assert.equal(trigger.props['aria-expanded'], true)
    for (const feature of featured) assert.ok(find(panel, node => node.props.src === feature.image.src))

    let focused = false
    group.props.onKeydown({
      key: 'Escape',
      currentTarget: {querySelector: () => ({focus: () => { focused = true }})},
      preventDefault() {},
      stopPropagation() {},
    })
    await nextTick()
    assert.equal(focused, true)
    assert.equal(trigger.props['aria-expanded'], false)
  } finally {
    view.unmount()
  }
})
