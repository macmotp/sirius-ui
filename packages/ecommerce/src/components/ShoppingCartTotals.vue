<script setup lang="ts">
import type { SShoppingCartSummary } from '../shoppingCart.types'

defineProps<{ summary: SShoppingCartSummary }>()
</script>

<template>
  <dl class="m-0 grid gap-3" aria-live="polite" aria-atomic="true">
    <div class="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm">
      <dt :class="summary.total === undefined ? 'font-semibold text-content' : 'text-content-muted'">Subtotal</dt>
      <dd class="m-0 font-semibold tabular-nums wrap-anywhere">{{ summary.subtotal }}</dd>
    </div>
    <div v-for="adjustment in summary.adjustments" :key="adjustment.id" class="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm">
      <dt class="text-content-muted wrap-anywhere">{{ adjustment.label }}</dt>
      <dd class="m-0 tabular-nums wrap-anywhere">{{ adjustment.amount }}</dd>
    </div>
    <div v-if="summary.total !== undefined" class="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-solid border-line pt-3 font-semibold">
      <dt>Order total</dt>
      <dd class="m-0 tabular-nums wrap-anywhere">{{ summary.total }}</dd>
    </div>
  </dl>
  <p v-if="summary.note" class="mb-0 mt-3 text-sm leading-relaxed text-content-muted wrap-anywhere">{{ summary.note }}</p>
</template>
