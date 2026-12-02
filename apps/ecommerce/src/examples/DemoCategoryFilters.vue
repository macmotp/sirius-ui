<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { SCategoryFilters, SProductList } from '@macmotp/sirius-ui-ecommerce'
import { SButton, SSelect } from '@macmotp/sirius-ui-vue'
import DemoProductQuickview from './DemoProductQuickview.vue'
import { filterCatalog, filterGroups, sortOptions } from './categoryFilterCatalog'
import { productHref } from '../routes'

const { storefront = false, categoryId } = defineProps<{ storefront?: boolean; categoryId?: string }>()
const applied = shallowRef<readonly string[]>([])
const sort = shallowRef('featured')
const products = computed(() => filterCatalog(applied.value, sort.value, categoryId))
const groups = computed(() => categoryId ? filterGroups.filter(group => group.id !== 'collection') : filterGroups)
</script>

<template>
  <SCategoryFilters v-model="applied" :groups="groups" title="Filter gear" :heading-level="storefront ? 2 : 3">
    <template #toolbar>
      <div class="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-3">
        <p role="status" class="m-0 text-sm text-content-muted">
          {{ products.length }} {{ products.length === 1 ? 'product' : 'products' }}
        </p>
        <label class="flex min-w-0 items-center gap-2 text-sm text-content-muted">
          <span class="shrink-0">Sort by</span>
          <SSelect v-model="sort" :options="sortOptions" size="sm" />
        </label>
      </div>
    </template>

    <DemoProductQuickview v-slot="{ show }" :details-href="storefront ? productHref('daypack') : undefined">
      <SProductList
        title="Trail gear"
        variant="detailed"
        :heading-level="storefront ? 2 : 3"
        :class="{ '2xl:[&>ul]:grid-cols-4': storefront }"
        :products="products"
        empty-label="No products match these filters. Try clearing a filter."
      >
        <template #actions="{ product }">
          <SButton v-if="product.id === 'daypack'" variant="outline" size="sm" aria-haspopup="dialog" :aria-label="`Quick view ${product.name}`" @click="show">
            Quick view
          </SButton>
        </template>
      </SProductList>
    </DemoProductQuickview>
  </SCategoryFilters>
</template>
