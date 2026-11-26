import assert from 'node:assert/strict'
import test from 'node:test'
import { h, nextTick } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { SImageGallery } from '../dist/index.js'
import { mountComponent } from './renderer.mjs'
const images = [{ id: 'room', src: '/room.jpg', alt: 'A sunlit bedroom', label: 'Bedroom' }, { id: 'garden', src: '/garden.jpg', alt: 'A green courtyard', label: 'Garden' }]
const nodes = (node, match) => [...(match(node) ? [node] : []), ...node.children.flatMap(child => nodes(child, match))]
const text = node => node.text + node.children.map(text).join('')

test('image gallery names thumbnail buttons and renders an accessible empty state', async () => {
  const html = await renderToString(h(SImageGallery, { images, label: 'Our photographs' }))
  assert.match(html, /role="list" aria-label="Our photographs"/)
  assert.match(html, /aria-label="Open photo: Bedroom"/)
  assert.match(html, /<img[^>]* alt(?:="")? loading=/)
  const empty = await renderToString(h(SImageGallery, { images: [], emptyLabel: 'No photographs yet' }))
  assert.match(empty, /role="status"[^>]*>No photographs yet/)
  assert.doesNotMatch(empty, /<button/)
})

test('image viewer snapshots records, clamps navigation and restores a removed trigger to its list', async () => {
  const view = mountComponent(SImageGallery, { images, formatPosition: (n, total) => `${n} / ${total}` })
  const find = match => nodes(view.element.parent, match)[0]
  const button = label => find(node => node.type === 'button' && node.props['aria-label'] === label)
  let focused = 0
  try {
    const dialog = find(node => node.type === 'dialog')
    dialog.open = false
    dialog.showModal = () => { dialog.open = true }
    dialog.close = () => { dialog.open = false }
    const trigger = button('Open photo: Bedroom')
    trigger.focus = () => {}; trigger.isConnected = true
    find(node => node.type === 'ul').focus = () => { focused++ }
    trigger.props.onClick({ currentTarget: trigger }); await nextTick()
    assert.equal(dialog.open, true)
    assert.equal(button('Previous photo').props.disabled, true)
    view.state.value = { ...view.state.value, images: [] }; await nextTick()
    trigger.isConnected = false
    button('Next photo').props.onClick({}); await nextTick()
    assert.equal(button('Next photo').props.disabled, true)
    assert.equal(text(find(node => node.props.role === 'status' && text(node) === '2 / 2')), '2 / 2')
    assert.ok(find(node => node.type === 'img' && node.props.alt === 'A green courtyard'))
    dialog.open = false
    dialog.props.onClose({}); await nextTick()
    assert.equal(focused, 1)
    assert.equal(button('Next photo'), undefined)
  } finally { view.unmount() }
})
