<script setup lang="ts">
import { useId } from 'vue'
import { SButton } from '@macmotp/sirius-ui-vue'
import ProductListCard from './ProductListCard.vue'
import type { SProductListItem, SProductListProps } from '../productList.types'

withDefaults(defineProps<SProductListProps>(), {
  variant: 'inline',
  headingLevel: 2,
  emptyLabel: 'No products to display.',
})
defineSlots<{ actions?(props: { product: SProductListItem }): unknown }>()
const titleId = useId()
const layouts = {
  inline: 'grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-x-6',
  tall: 'max-w-sm grid-cols-1 gap-6 sm:max-w-none sm:grid-cols-3',
  compact: 'grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4',
  detailed: 'grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6',
}
</script>

<template>
  <section :aria-labelledby="titleId" class="min-w-0 font-sans text-content">
    <header class="mb-4 flex flex-wrap items-center justify-between gap-3">
      <component :is="`h${headingLevel}`" :id="titleId" class="m-0 text-xl font-semibold tracking-tight wrap-anywhere" :class="{ 'sm:text-2xl': variant !== 'compact' }">{{ title }}</component>
      <SButton v-if="collection" :href="collection.href" variant="ghost" size="sm">
        {{ collection.label }} <span aria-hidden="true">→</span>
      </SButton>
    </header>

    <ul v-if="products.length" role="list" class="m-0 grid list-none p-0" :class="layouts[variant]">
      <li v-for="product in products" :key="product.id" class="min-w-0">
        <ProductListCard :product="product" :variant="variant" :heading-level="headingLevel + 1">
          <template v-if="$slots.actions" #actions><slot name="actions" :product="product" /></template>
        </ProductListCard>
      </li>
    </ul>
    <p v-else class="m-0 rounded-2xl bg-surface p-5 text-sm text-content-muted">{{ emptyLabel }}</p>
  </section>
</template>
