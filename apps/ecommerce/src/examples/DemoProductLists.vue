<script setup lang="ts">
import { SProductList } from '@macmotp/sirius-ui-ecommerce'
import { STabs } from '@macmotp/sirius-ui-vue'
import { productListExamples } from './productListExamples'
</script>

<template>
  <STabs :items="productListExamples" label="Product list layouts" variant="pills" size="sm">
    <template #panel="{ item }">
      <SProductList
        class="pt-4"
        :title="item.title"
        :products="item.products"
        :variant="item.value"
        :heading-level="3"
      />
    </template>
  </STabs>
</template>
