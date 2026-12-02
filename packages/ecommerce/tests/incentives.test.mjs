import assert from 'node:assert/strict'
import { test } from 'node:test'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { SIncentives } from '../dist/index.js'

const items = [
  { id: 'shipping', icon: 'truck', title: 'Flexible delivery', description: 'Standard or express shipping.' },
  { id: 'warranty', icon: 'shieldCheck', title: 'Gear warranty' },
  { id: 'exchange', icon: 'refreshCw', title: 'Size exchanges' },
]
const image = { src: '/weekend-kit.webp', alt: 'Trail gear on a table', width: 619, height: 419 }

test('all incentive layouts display decorative icon glyphs and reserve photography for the image variant', async () => {
  for (const variant of ['with-image', 'with-header', 'simple']) {
    const html = await renderToString(h(SIncentives, {
      variant,
      title: 'Our benefits',
      description: 'Shop with support.',
      headingLevel: 3,
      items,
      image,
    }))
    assert.match(html, /<section aria-labelledby="[^"]+"/)
    assert.match(html, /<h3[^>]*>Our benefits<\/h3>/)
    assert.match(html, /<h4[^>]*>Gear warranty<\/h4>/)
    assert.equal(html.match(/<svg[^>]+aria-hidden="true"/g)?.length, 3)
    assert.equal(html.match(/<path d="/g)?.length, 3)
    assert.equal(html.includes('class="sr-only"'), variant === 'simple')
    assert.equal(html.includes('Shop with support.'), variant !== 'simple')
    assert.equal(html.includes('<img '), variant === 'with-image')
    if (variant === 'with-image') assert.match(html, /<img src="\/weekend-kit.webp" alt="Trail gear on a table"/)
  }
})

test('empty incentive lists omit the section', async () => {
  assert.doesNotMatch(await renderToString(h(SIncentives, { items: [] })), /<section|<ul/)
})
