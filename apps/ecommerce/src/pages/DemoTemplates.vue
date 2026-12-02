<script setup lang="ts">
import DemoPromoSections from '../examples/DemoPromoSections.vue'
import { promoSectionsHash, promoSectionsId } from '../routes'
import { SButton } from '@macmotp/sirius-ui-vue'
import DemoCategoryFilters from '../examples/DemoCategoryFilters.vue'
import DemoCategoryPreview from '../examples/DemoCategoryPreview.vue'
import DemoIncentives from '../examples/DemoIncentives.vue'
import DemoProductFeatures from '../examples/DemoProductFeatures.vue'
import DemoProductLists from '../examples/DemoProductLists.vue'
import DemoProductOverview from '../examples/DemoProductOverview.vue'
import DemoProductQuickview from '../examples/DemoProductQuickview.vue'
import DemoStoreNavigation from '../examples/DemoStoreNavigation.vue'
import { cartHash, categoryFiltersHash, categoryFiltersId, categoryPreviewHash, categoryPreviewId, overviewId, productFeaturesHash, productFeaturesId, productListsHash, productListsId, productQuickviewHash, productQuickviewId, shoppingCartHash, shoppingCartId } from '../routes'
import { storeNavigationHash, storeNavigationId } from '../routes'
import { orderDetailsHash, orderDetailsId, orderHistoryHash, orderHistoryId, orderHistoryTemplateHash, orderTemplatesHash } from '../routes'
import { incentivesHash, incentivesId } from '../routes'

const emit = defineEmits<{ openCart: [] }>()
</script>

<template>
  <nav aria-label="Template sections" class="mb-6 flex flex-wrap gap-2">
    <SButton :href="productListsHash" variant="outline" size="sm">Jump to Product Lists</SButton>
    <SButton :href="categoryPreviewHash" variant="outline" size="sm">Jump to Category Preview</SButton>
    <SButton :href="shoppingCartHash" variant="outline" size="sm">Jump to Shopping Cart</SButton>
    <SButton :href="categoryFiltersHash" variant="outline" size="sm">Jump to Category Filters</SButton>
    <SButton :href="productQuickviewHash" variant="outline" size="sm">Jump to Product Quickview</SButton>
    <SButton :href="productFeaturesHash" variant="outline" size="sm">Jump to Product Features</SButton>
    <SButton :href="promoSectionsHash" variant="outline" size="sm">Jump to Promo Sections</SButton>
    <SButton :href="storeNavigationHash" variant="outline" size="sm">Jump to Store Navigation</SButton>
    <SButton :href="orderTemplatesHash" variant="outline" size="sm">Jump to Order Details</SButton>
    <SButton :href="orderHistoryTemplateHash" variant="outline" size="sm">Jump to Order History</SButton>
    <SButton :href="incentivesHash" variant="outline" size="sm">Jump to Incentives</SButton>
  </nav>

  <div class="mb-10">
    <h2 :id="overviewId" tabindex="-1" class="mb-5 text-lg font-semibold">Product Overview</h2>
    <DemoProductOverview />
  </div>

  <div class="mb-10 border-y border-line py-8">
    <h2 :id="productListsId" tabindex="-1" class="mb-4 text-lg font-semibold">Product Lists</h2>
    <DemoProductLists />
  </div>

  <div class="mb-10 border-b border-line pb-8">
    <h2 :id="categoryPreviewId" tabindex="-1" class="mb-4 text-lg font-semibold">Category Preview</h2>
    <DemoCategoryPreview />
  </div>

  <div class="mb-10 border-b border-line pb-8">
    <h2 :id="shoppingCartId" tabindex="-1" class="mb-4 text-lg font-semibold">Shopping Cart</h2>
    <div class="flex flex-wrap gap-2">
      <SButton :href="cartHash" variant="outline">View full-page cart</SButton>
      <SButton variant="soft" aria-haspopup="dialog" @click="emit('openCart')">Open cart drawer</SButton>
    </div>
  </div>

  <div class="mb-10 border-b border-line pb-8">
    <h2 :id="categoryFiltersId" tabindex="-1" class="mb-4 text-lg font-semibold">Category Filters</h2>
    <DemoCategoryFilters />
  </div>

  <div class="mb-10 border-b border-line pb-8">
    <h2 :id="productQuickviewId" tabindex="-1" class="mb-4 text-lg font-semibold">Product Quickview</h2>
    <DemoProductQuickview />
  </div>

  <div class="mb-10 border-b border-line pb-8">
    <h2 :id="productFeaturesId" tabindex="-1" class="mb-4 text-lg font-semibold">Product Features</h2>
    <DemoProductFeatures />
  </div>

  <div class="mb-10 border-b border-line pb-8">
    <h2 :id="storeNavigationId" tabindex="-1" class="mb-4 text-lg font-semibold">Store Navigation</h2>
    <DemoStoreNavigation @open-cart="emit('openCart')" />
  </div>

  <section class="mb-10 border-b border-line pb-8" :aria-labelledby="promoSectionsId">
    <h2 :id="promoSectionsId" tabindex="-1" class="mb-4 text-lg font-semibold">Promo Sections</h2>
    <DemoPromoSections />
  </section>

  <section class="mb-10 border-b border-line pb-8" :aria-labelledby="orderDetailsId">
    <h2 :id="orderDetailsId" tabindex="-1" class="mb-4 text-lg font-semibold">Order Details</h2>
    <SButton :href="orderDetailsHash" variant="outline">View order details</SButton>
  </section>

  <section class="mb-10 border-b border-line pb-8" :aria-labelledby="orderHistoryId">
    <h2 :id="orderHistoryId" tabindex="-1" class="mb-4 text-lg font-semibold">Order History</h2>
    <SButton :href="orderHistoryHash" variant="outline">View order history</SButton>
  </section>

  <section class="mb-10 border-b border-line pb-8" :aria-labelledby="incentivesId">
    <h2 :id="incentivesId" tabindex="-1" class="mb-4 text-lg font-semibold">Incentives</h2>
    <DemoIncentives />
  </section>
</template>
