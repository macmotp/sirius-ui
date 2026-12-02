<script setup lang="ts">
import { shallowRef } from 'vue'
import { SProductOverview, SProductReviews } from '@macmotp/sirius-ui-ecommerce'
import type { SProductSelection, SProductShareChannel } from '@macmotp/sirius-ui-ecommerce'
import { productHref, productReviewsHash, productReviewsId, reviewsId } from '../routes'
import { daypackReviews, daypackVariant, defaultDaypackSelection, demoDaypack, imageSrc } from './demoDaypack'
import { useDemoCart } from './useDemoCart'

defineProps<{ page?: boolean }>()

const details = [
  { value: 'features', label: 'Features', items: ['Water-resistant ripstop shell', 'Padded shoulder straps and breathable mesh back', 'Easy-access zip pocket and adjustable side straps'] },
  { value: 'care', label: 'Care instructions', items: ['Spot clean with a damp cloth', 'Leave unzipped to air dry'] },
  { value: 'delivery', label: 'Delivery', items: ['Standard delivery takes 4–7 business days', 'Express delivery takes 2–3 business days'] },
]
const color = shallowRef(defaultDaypackSelection.color)
const size = shallowRef(defaultDaypackSelection.size)
const favorite = shallowRef(false)
const status = shallowRef('')
const cart = useDemoCart()

function add(selection: SProductSelection) {
  const variant = daypackVariant(selection)
  if (!variant) return
  status.value = cart.addDaypack(variant.color, variant.size)
    ? `Added ${variant.color} / ${variant.size} to the cart. ${cart.count.value} items total.`
    : `The cart already has the maximum quantity for ${variant.color} / ${variant.size}.`
}

async function copyShareLink(channel: SProductShareChannel) {
  const link = new URL(productHref('daypack'), window.location.href)
  const name = channel === 'facebook' ? 'Facebook' : 'Instagram'
  try {
    await navigator.clipboard.writeText(link.href)
    status.value = `Demo link copied for sharing on ${name}.`
  } catch {
    status.value = 'Copy the demo link from your browser’s address bar to share it.'
  }
}
</script>

<template>
  <SProductOverview
    v-model:color="color"
    v-model:size="size"
    v-model:favorite="favorite"
    v-bind="demoDaypack"
    :details="details"
    :rating="page ? { ...demoDaypack.rating, href: productReviewsHash } : demoDaypack.rating"
    :heading-level="page ? 1 : 3"
    :share-links="{ facebook: null, instagram: null }"
    @add="add"
    @share="copyShareLink"
  >
    <template #actions>
      <p role="status" class="m-0 basis-full text-sm text-content-muted empty:sr-only">{{ status }}</p>
    </template>
    <template #size-guide>
      <p class="m-0 leading-6 text-content-muted">Choose 16 L for your daily essentials or 22 L if you regularly carry a lunch box and a change of clothes.</p>
    </template>
    <template #detail="{ item }">
      <div class="grid items-start gap-5" :class="{ 'sm:grid-cols-[minmax(0,1fr)_minmax(0,14rem)]': item.value === 'features' }">
        <div>
          <p v-if="item.value === 'features'" class="m-0 mb-3">The ripstop shell stands up to everyday wear. A front zip pocket keeps small items handy, and side straps cinch the pack down when you’re carrying less.</p>
          <ul class="m-0 list-disc space-y-1 ps-5">
            <li v-for="detail in item.items" :key="detail">{{ detail }}</li>
          </ul>
        </div>
        <figure v-if="item.value === 'features'" class="m-0 max-w-56">
          <img :src="imageSrc('detail')" alt="Close-up of the Trailhead Daypack’s ripstop weave and zipper" width="626" height="626" loading="lazy" class="block h-auto w-full rounded-xl" />
          <figcaption class="mt-2 text-xs">Ripstop weave and front pocket zipper</figcaption>
        </figure>
      </div>
    </template>
  </SProductOverview>

  <SProductReviews :id="page ? productReviewsId : reviewsId" :reviews="daypackReviews" title="Sample reviews" :heading-level="page ? 2 : 3" tabindex="-1" class="mt-8" />
</template>
