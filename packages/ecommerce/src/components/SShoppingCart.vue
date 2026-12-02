<script setup lang="ts">
import { useId } from 'vue'
import { SButton, SCard } from '@macmotp/sirius-ui-vue'
import ShoppingCartItems from './ShoppingCartItems.vue'
import ShoppingCartTotals from './ShoppingCartTotals.vue'
import type { SShoppingCartEmits, SShoppingCartProps } from '../shoppingCart.types'

withDefaults(defineProps<SShoppingCartProps>(), {
  headingLevel: 2,
  checkoutLabel: 'Checkout',
})
const emit = defineEmits<SShoppingCartEmits>()
const summaryId = useId()
</script>

<template>
  <div class="grid min-w-0 gap-6 font-sans text-content lg:grid-cols-[minmax(0,1fr)_minmax(17rem,23rem)] lg:items-start lg:gap-8">
    <ShoppingCartItems
      :items="items"
      :heading-level="headingLevel"
      @quantity-change="(id, quantity) => emit('quantityChange', id, quantity)"
      @remove="emit('remove', $event)"
    />
    <SCard bento="top-right">
      <section :aria-labelledby="summaryId">
        <component :is="`h${headingLevel}`" :id="summaryId" class="m-0 mb-4 text-lg font-semibold">Order summary</component>
        <ShoppingCartTotals :summary="summary" />
        <SButton
          class="mt-5"
          variant="solid"
          full-width
          :disabled="checkoutDisabled || !items.length"
          :loading="checkoutLoading"
          @click="emit('checkout')"
        >{{ checkoutLabel }}</SButton>
        <SButton v-if="continueHref" class="mt-2" :href="continueHref" variant="ghost" full-width>Continue shopping</SButton>
      </section>
    </SCard>
  </div>
</template>
