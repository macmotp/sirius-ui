<script setup lang="ts">
import { SProductFeatures } from '@macmotp/sirius-ui-ecommerce'
import { STabs } from '@macmotp/sirius-ui-vue'
import { productFeatureExamples } from './productFeatureExamples'
</script>

<template>
  <STabs :items="productFeatureExamples" label="Product feature layouts" variant="pills" size="sm">
    <template #panel="{ item }">
      <SProductFeatures v-bind="item.section" :heading-level="3" class="pt-5" />
    </template>
  </STabs>
</template>
