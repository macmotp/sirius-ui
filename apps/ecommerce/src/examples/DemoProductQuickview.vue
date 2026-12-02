<script setup lang="ts">
import { shallowRef } from 'vue'
import { SProductQuickview, type SProductSelection } from '@macmotp/sirius-ui-ecommerce'
import { SButton } from '@macmotp/sirius-ui-vue'
import { overviewHash, overviewId } from '../routes'
import { daypackVariant, defaultDaypackSelection, demoDaypack } from './demoDaypack'
import { useDemoCart } from './useDemoCart'

defineSlots<{ default?(props: { show: () => void }): unknown }>()
const { detailsHref = overviewHash } = defineProps<{ detailsHref?: string }>()

const { images: [image], ...product } = demoDaypack
const availability = { label: 'In stock', color: 'success' } as const
const open = shallowRef(false)
const color = shallowRef(defaultDaypackSelection.color)
const size = shallowRef(defaultDaypackSelection.size)
const status = shallowRef('')
const cart = useDemoCart()
let navigateOnClose = false

function show() {
  color.value = defaultDaypackSelection.color
  size.value = defaultDaypackSelection.size
  status.value = ''
  navigateOnClose = false
  open.value = true
}

function add(selection: SProductSelection) {
  const variant = daypackVariant(selection)
  if (!variant) return
  status.value = cart.addDaypack(variant.color, variant.size)
    ? `Added ${variant.color} / ${variant.size} to the cart.`
    : `The cart already has the maximum quantity for ${variant.color} / ${variant.size}.`
}

function viewDetails(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  event.preventDefault()
  navigateOnClose = true
  open.value = false
}

function onClose() {
  if (!navigateOnClose) return
  navigateOnClose = false
  if (window.location.hash === detailsHref) {
    document.getElementById(detailsHref === overviewHash ? overviewId : 'ecommerce-content')?.focus()
  } else window.location.hash = detailsHref
}
</script>

<template>
  <slot :show="show">
    <SButton variant="outline" aria-haspopup="dialog" @click="show">Quick view {{ product.title }}</SButton>
  </slot>
  <SProductQuickview
    v-if="image"
    v-bind="product"
    v-model:open="open"
    v-model:color="color"
    v-model:size="size"
    :image="image"
    :availability="availability"
    :details-href="detailsHref"
    @add="add"
    @details="viewDetails"
    @close="onClose"
  >
    <template #status><p role="status" class="m-0 text-sm text-content-muted empty:sr-only">{{ status }}</p></template>
  </SProductQuickview>
</template>
