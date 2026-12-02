<script setup lang="ts">
import { SButton } from '@macmotp/sirius-ui-vue'
import { demoCategories } from '../examples/categoryPreviewExamples'
import DemoCategoryFilters from '../examples/DemoCategoryFilters.vue'
import { categoryHash } from '../routes'

defineProps<{ category?: (typeof demoCategories)[number] }>()
</script>

<template>
  <p v-if="category?.description" class="m-0 mb-5 max-w-prose text-content-muted">{{ category.description }}</p>
  <nav aria-label="Product categories" class="mb-8 flex flex-wrap gap-2">
    <SButton :href="categoryHash" :variant="category ? 'outline' : 'soft'" :aria-current="category ? undefined : 'page'" size="sm">All gear</SButton>
    <SButton
      v-for="collection in demoCategories"
      :key="collection.id"
      :href="collection.href"
      :variant="category?.id === collection.id ? 'soft' : 'outline'"
      :aria-current="category?.id === collection.id ? 'page' : undefined"
      size="sm"
    >
      {{ collection.name }}
    </SButton>
  </nav>
  <DemoCategoryFilters :key="category?.id ?? categoryHash" :category-id="category?.id" storefront />
</template>
