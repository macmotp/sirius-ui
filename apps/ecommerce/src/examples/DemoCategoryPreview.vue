<script setup lang="ts">
import { SCategoryPreview } from '@macmotp/sirius-ui-ecommerce'
import { STabs } from '@macmotp/sirius-ui-vue'
import { categoryPreviewExamples } from './categoryPreviewExamples'

const browse = { label: 'Browse all categories', href: '#category' }
</script>

<template>
  <STabs :items="categoryPreviewExamples" label="Category preview layouts" variant="pills" size="sm">
    <template #panel="{ item }">
      <SCategoryPreview
        class="pt-4"
        :title="item.title"
        :categories="item.categories"
        :variant="item.value"
        :heading-level="3"
        :browse="browse"
      />
    </template>
  </STabs>
</template>
