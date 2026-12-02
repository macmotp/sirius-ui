<script setup lang="ts">
import { computed } from 'vue'
import { SBadge, SButton, SDialog } from '@macmotp/sirius-ui-vue'
import ProductColorOptions from './ProductColorOptions.vue'
import ProductSizeOptions from './ProductSizeOptions.vue'
import ProductStars from './ProductStars.vue'
import type { SProductSelection } from '../productOverview.types'
import type { SProductQuickviewProps } from '../productQuickview.types'

const props = withDefaults(defineProps<SProductQuickviewProps>(), {
  colors: () => [],
  sizes: () => [],
  addLabel: 'Add to cart',
})
const open = defineModel<boolean>('open', { default: false })
const color = defineModel<string>('color', { default: '' })
const size = defineModel<string>('size', { default: '' })
const emit = defineEmits<{ add: [selection: SProductSelection]; details: [event: MouseEvent]; close: [event: Event] }>()
defineSlots<{ status?(): unknown }>()

const canAdd = computed(() => open.value && !props.addDisabled && !props.adding &&
  (!props.colors.length || props.colors.some(option => option.id === color.value && !option.disabled)) &&
  (!props.sizes.length || props.sizes.some(option => option.id === size.value && !option.disabled)),
)
const average = computed(() => {
  const value = props.rating?.average ?? 0
  return Number.isFinite(value) ? Math.min(5, Math.max(0, value)) : 0
})

function add() {
  if (canAdd.value) emit('add', { color: props.colors.length ? color.value : '', size: props.sizes.length ? size.value : '' })
}

function viewDetails(event: MouseEvent) {
  emit('details', event)
  if (!event.defaultPrevented && event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    open.value = false
  }
}
</script>

<template>
  <SDialog v-model:open="open" :title="title" size="xl" @close="emit('close', $event)">
    <template #title><span class="text-2xl tracking-tight wrap-anywhere">{{ title }}</span></template>
    <div class="grid min-w-0 items-start gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:gap-7">
      <img
        :src="image.src"
        :alt="image.alt"
        :width="image.width"
        :height="image.height"
        class="block aspect-square h-auto w-full rounded-2xl bg-surface-muted object-cover sm:aspect-[4/5]"
      />

      <div class="min-w-0">
        <div class="flex flex-wrap items-baseline gap-x-3 gap-y-2">
          <span class="text-xl font-semibold tabular-nums wrap-anywhere"><span v-if="originalPrice" class="sr-only">Sale price </span>{{ price }}</span>
          <span v-if="originalPrice" class="text-sm text-content-muted"><span class="sr-only">Original price </span><s>{{ originalPrice }}</s></span>
          <SBadge v-if="promotion" color="warning">{{ promotion }}</SBadge>
        </div>
        <div v-if="rating" class="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-content-muted">
          <template v-if="rating.count > 0">
            <ProductStars :rating="average" />
            <span>{{ Number(average.toFixed(1)) }}<span class="sr-only"> out of 5 stars</span> · {{ rating.count }} {{ rating.count === 1 ? 'review' : 'reviews' }}</span>
          </template>
          <span v-else>No reviews yet</span>
        </div>
        <SBadge v-if="availability" :color="availability.color" class="mt-3">{{ availability.label }}</SBadge>
        <p v-if="description" class="m-0 mt-3 text-sm leading-relaxed text-content-muted wrap-anywhere">{{ description }}</p>

        <form class="mt-5 grid gap-4" @submit.prevent="add">
          <ProductColorOptions v-model="color" :colors="colors" />

          <ProductSizeOptions v-model="size" :sizes="sizes" />

          <SButton type="submit" variant="solid" full-width :disabled="!canAdd" :loading="adding">{{ addLabel }}</SButton>
          <SButton v-if="detailsHref" :href="detailsHref" variant="ghost" full-width @click="viewDetails">View full details</SButton>
          <slot name="status" />
        </form>
      </div>
    </div>
  </SDialog>
</template>
