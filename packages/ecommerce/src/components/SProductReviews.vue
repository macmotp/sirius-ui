<script setup lang="ts">
import { useId } from 'vue'
import { SAvatar } from '@macmotp/sirius-ui-vue'
import ProductStars from './ProductStars.vue'
import type { SProductReviewsProps } from '../productOverview.types'

withDefaults(defineProps<SProductReviewsProps>(), {
  title: 'Customer reviews',
  headingLevel: 2,
})
const titleId = useId()
</script>

<template>
  <section :aria-labelledby="titleId" class="rounded-2xl border border-solid border-line bg-surface px-4 py-5 font-sans text-content sm:px-6">
    <component :is="`h${headingLevel}`" :id="titleId" class="m-0 text-lg font-semibold">{{ title }}</component>
    <p v-if="!reviews.length" class="mb-0 mt-3 text-sm text-content-muted">No reviews yet.</p>
    <ul v-else role="list" class="m-0 mt-2 list-none divide-y divide-solid divide-line p-0">
      <li v-for="review in reviews" :key="review.id" class="flex gap-3 py-5 last:pb-0 sm:gap-4">
        <SAvatar :name="review.author" :src="review.avatarSrc" alt="" />
        <div class="min-w-0">
          <component :is="`h${headingLevel + 1}`" class="m-0 text-sm font-semibold wrap-anywhere">{{ review.author }}</component>
          <time :datetime="review.datetime" class="mt-0.5 block text-xs text-content-muted">{{ review.date }}</time>
          <div class="mt-2">
            <ProductStars :rating="review.rating" />
            <span class="sr-only">{{ review.rating }} out of 5 stars</span>
          </div>
          <p class="m-0 mt-2 whitespace-pre-line text-sm leading-6 text-content-muted wrap-anywhere">{{ review.content }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>
