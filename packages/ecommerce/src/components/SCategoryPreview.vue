<script setup lang="ts">
import { useId } from 'vue'
import { SButton } from '@macmotp/sirius-ui-vue'
import CategoryPreviewTile from './CategoryPreviewTile.vue'
import type { SCategoryPreviewProps } from '../categoryPreview.types'

withDefaults(defineProps<SCategoryPreviewProps>(), {
  variant: 'image-background',
  headingLevel: 2,
})

const titleId = useId()
const layouts = {
  'image-background': 'gap-3 sm:grid-cols-2 sm:gap-4',
  overlay: 'gap-4',
  inline: 'grid-flow-col auto-cols-[minmax(10rem,70%)] gap-3 overflow-x-auto snap-x px-1 pt-1 pb-3 sm:auto-cols-[minmax(11rem,1fr)]',
  split: 'gap-4 md:grid-cols-2',
}
</script>

<template>
  <section v-if="categories.length" :aria-labelledby="titleId" class="min-w-0 font-sans text-content">
    <header class="mb-4 flex flex-wrap items-center justify-between gap-3">
      <component :is="`h${headingLevel}`" :id="titleId" class="m-0 text-xl font-semibold tracking-tight wrap-anywhere sm:text-2xl">
        {{ title }}
      </component>
      <SButton v-if="browse" :href="browse.href" variant="ghost" size="sm">
        {{ browse.label }} <span aria-hidden="true">→</span>
      </SButton>
    </header>
    <ul role="list" class="m-0 grid list-none p-0" :class="layouts[variant]">
      <li
        v-for="category in categories"
        :key="category.id"
        class="min-w-0"
        :class="{
          'sm:first:col-span-2 sm:first:min-h-80': variant === 'image-background',
          'snap-start': variant === 'inline',
        }"
      >
        <CategoryPreviewTile :category="category" :variant="variant" :heading-level="headingLevel + 1" />
      </li>
    </ul>
  </section>
</template>
