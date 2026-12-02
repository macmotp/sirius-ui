import assert from 'node:assert/strict'
import { test } from 'node:test'
import { renderToString } from '@vue/server-renderer'
import { h } from 'vue'
import { SCategoryPreview } from '../dist/index.js'

const categories = [
  { id: 'packs', name: 'Packs', href: '/collections/packs', imageSrc: '/packs.webp', imageAlt: 'Two mountain packs', description: 'Pack for the trail.' },
  { id: 'camp', name: 'Camp', href: '/collections/camp', imageSrc: '/camp.webp', imageAlt: '' },
]

test('category layouts keep native links, heading levels, and image alternatives', async () => {
  for (const variant of ['image-background', 'overlay', 'inline', 'split']) {
    const html = await renderToString(h(SCategoryPreview, {
      title: 'Collections',
      variant,
      categories,
      headingLevel: 3,
      browse: { label: 'Browse categories', href: '/collections' },
    }))

    const title = html.match(/<h3 id="([^"]+)"[^>]*>Collections<\/h3>/)?.[1]
    assert.ok(title)
    assert.ok(html.includes(`aria-labelledby="${title}"`))
    assert.equal((html.match(/<h4 /g) ?? []).length, 2)
    assert.equal((html.match(/href="\/collections\//g) ?? []).length, 2)
    assert.match(html, /href="\/collections"/)
    assert.match(html, /href="\/collections\/packs"/)
    assert.match(html, /href="\/collections\/camp"/)
    assert.match(html, /src="\/packs\.webp" alt="Two mountain packs"/)
    assert.match(html, /src="\/camp\.webp" alt(?:="")?(?=\s|>)/)
    assert.equal(html.includes('Pack for the trail.'), variant === 'overlay' || variant === 'split')
  }
})

test('empty category previews omit the section and its heading', async () => {
  const html = await renderToString(h(SCategoryPreview, { title: 'Collections', categories: [] }))
  assert.doesNotMatch(html, /<section|Collections/)
})
