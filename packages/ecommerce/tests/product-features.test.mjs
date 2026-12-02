import assert from 'node:assert/strict'
import { test } from 'node:test'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { SProductFeatures } from '../dist/index.js'

const feature = {
  id: 'carry', title: 'Carry system', description: 'Adjustable straps', image: { src: '/straps.webp', alt: 'Padded straps' },
}

test('illustrated product features preserve image alternatives and the section heading hierarchy', async () => {
  for (const variant of ['intro', 'wide']) {
    const html = await renderToString(h(SProductFeatures, { variant, title: 'Pack details', features: [feature], headingLevel: 3 }))
    const headingId = html.match(/<h3 id="([^"]+)"[^>]*>Pack details<\/h3>/)?.[1]
    assert.ok(headingId)
    assert.ok(html.includes(`aria-labelledby="${headingId}"`))
    assert.match(html, /<h4[^>]*>Carry system<\/h4>/)
    assert.match(html, /<img[^>]*alt="Padded straps"/)
  }
})

test('specifications are term-value pairs and support a decorative image', async () => {
  const html = await renderToString(h(SProductFeatures, {
    variant: 'specs', title: 'Specifications', image: { src: '/pack.webp', alt: '' }, specs: [{ id: 'capacity', label: 'Capacity', value: '22 L' }],
  }))
  assert.match(html, /<dl[^>]*>.*<dt[^>]*>Capacity<\/dt><dd[^>]*>22 L<\/dd>/)
  assert.match(html, /<img[^>]*\salt(?:="")?(?=\s|>)/)
})

test('feature tabs associate the selected tab with its illustrated content', async () => {
  const html = await renderToString(h(SProductFeatures, {
    variant: 'tabs', title: 'Pack details', tabs: [
      { value: 'carry', label: 'Carry', features: [feature] },
      { value: 'storage', label: 'Storage', features: [{ ...feature, title: 'Interior sleeve' }] },
    ],
  }))
  const activeTab = html.match(/<button[^>]*aria-selected="true"[^>]*>/)?.[0]
  const panelId = activeTab?.match(/aria-controls="([^"]+)"/)?.[1]
  assert.ok(panelId)
  assert.ok(html.includes(`id="${panelId}"`))
  assert.match(html, /Carry system/)
  assert.doesNotMatch(html, /Interior sleeve/)
})
