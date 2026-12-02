<script setup lang="ts">
import { useId } from 'vue'
import { SCard } from '@macmotp/sirius-ui-vue'
import ShoppingCartItems from './ShoppingCartItems.vue'
import ShoppingCartTotals from './ShoppingCartTotals.vue'
import type { SCheckoutSummaryProps, SShoppingCartEmits } from '../shoppingCart.types'

defineProps<SCheckoutSummaryProps>()
const emit = defineEmits<Pick<SShoppingCartEmits, 'quantityChange' | 'remove'>>()
defineSlots<{ actions?(): unknown }>()
const headingId = useId()
</script>

<template>
  <aside :aria-labelledby="headingId" class="min-w-0 font-sans text-content">
    <SCard bento="top-right">
      <div class="grid gap-4 lg:max-h-[max(20rem,calc(100dvh-6rem))] lg:grid-rows-[auto_minmax(0,1fr)_auto]">
        <h2 :id="headingId" class="m-0 text-lg font-semibold">Order summary</h2>
        <ShoppingCartItems
          :items="items"
          :heading-level="3"
          compact
          class="lg:min-h-0 lg:overflow-y-auto lg:pe-1"
          @quantity-change="(id, quantity) => emit('quantityChange', id, quantity)"
          @remove="emit('remove', $event)"
        />
        <div class="border-t border-line pt-4">
          <ShoppingCartTotals :summary="summary" />
          <div v-if="$slots.actions" class="mt-5"><slot name="actions" /></div>
        </div>
      </div>
    </SCard>
  </aside>
</template>
