import assert from 'node:assert/strict'
import { test } from 'node:test'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { SPromoSection } from '../dist/index.js'

const image = { src: '/camp.webp', alt: '' }
const action = { label: 'Shop camp gear', href: '/collections/camp' }
const promo = { title: 'Stay out after sunset', image, action }

test('all promo variants render a labelled section with a primary destination link', async () => {
  for (const variant of ['fade', 'banner', 'overlap', 'split']) {
    const html = await renderToString(h(SPromoSection, { ...promo, variant, headingLevel: 3 }))
    const heading = html.match(/<h3 id="([^"]+)"/)
    assert.ok(heading, variant)
    assert.ok(html.includes(`<section aria-labelledby="${heading[1]}"`))
    const link = html.match(/<a\b[^>]*href="\/collections\/camp"[^>]*>/)?.[0]
    assert.ok(link)
    assert.match(link, /\bbg-primary(?: |")/)
    assert.equal((html.match(/<img /g) ?? []).length, 1)
    assert.match(html, /src="\/camp.webp" alt(?:="")?(?: |\s*\/?>)/)
  }
})

test('each promo variant renders the supporting content for its layout', async () => {
  const props = {
    ...promo,
    testimonials: [{ id: 'quote', quote: 'A welcome light at camp.', attribution: 'Sample camper' }],
    collections: [{ id: 'packs', label: 'Daypacks', href: '/collections/packs', image: { src: '/packs.webp', alt: 'Two daypacks' } }],
    offers: [{ id: 'sale', label: 'Trail sale', href: '/sale' }],
  }

  const fade = await renderToString(h(SPromoSection, props))
  assert.match(fade, /<blockquote/)
  assert.match(fade, /<figcaption[^>]*>Sample camper<\/figcaption>/)
  assert.doesNotMatch(fade, /href="\/(sale|collections\/packs)"/)

  const overlap = await renderToString(h(SPromoSection, { ...props, variant: 'overlap' }))
  assert.match(overlap, /href="\/collections\/packs"/)
  assert.match(overlap, /src="\/packs.webp" alt="Two daypacks"/)

  const split = await renderToString(h(SPromoSection, { ...props, variant: 'split' }))
  assert.match(split, /<nav aria-label="Current offers"/)
  assert.match(split, /href="\/sale"/)
})
