<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { SProductFeatures, SProductList, SProductOverview } from '@macmotp/sirius-ui-ecommerce'
import { SBadge, SButton, SIcon } from '@macmotp/sirius-ui-vue'
import { catalogItem, filterCatalog } from '../examples/categoryFilterCatalog'
import DemoProductOverview from '../examples/DemoProductOverview.vue'
import { productFeatureExamples } from '../examples/productFeatureExamples'
import { useDemoCart } from '../examples/useDemoCart'
import { categoryHash } from '../routes'

const { item } = defineProps<{ item: NonNullable<ReturnType<typeof catalogItem>> }>()
const cart = useDemoCart()
const feedback = shallowRef('')
const specs = productFeatureExamples.find(example => example.value === 'specs')?.section
const images = computed(() => [{ id: 'main', src: item.product.imageSrc, alt: item.product.imageAlt, label: item.product.name }])
const related = computed(() => filterCatalog([], 'featured', item.category?.id)
  .filter(product => product.id !== item.product.id).slice(0, 4))

function add() {
  feedback.value = cart.addProduct(String(item.product.id))
    ? `Added ${item.product.name} to the cart.`
    : `The cart already has the maximum quantity for ${item.product.name}.`
}
</script>

<template>
  <div class="grid gap-9 sm:gap-12">
    <div>
      <SButton :href="item.category?.href ?? categoryHash" variant="ghost" size="sm" class="mb-5">
        <template #leading><SIcon name="chevronLeft" /></template>
        {{ item.category?.name ?? 'Shop all gear' }}
      </SButton>
      <DemoProductOverview v-if="item.product.id === 'daypack'" page />
      <SProductOverview v-else :title="item.product.name" :price="item.product.price" :description="item.product.description ?? item.product.subtitle" :images="images" @add="add">
        <template #actions>
          <SBadge v-if="item.shipsLater" color="warning">Ships in 5–7 days</SBadge>
          <p role="status" class="m-0 basis-full text-sm text-content-muted empty:sr-only">{{ feedback }}</p>
        </template>
      </SProductOverview>
    </div>
    <SProductFeatures v-if="item.product.id === 'daypack' && specs" v-bind="specs" />
    <SProductList v-if="related.length" title="More from this collection" :products="related" variant="detailed" />
  </div>
</template>
