<script setup lang="ts">
import { SButton, SDrawer } from '@macmotp/sirius-ui-vue'
import ShoppingCartItems from './ShoppingCartItems.vue'
import ShoppingCartTotals from './ShoppingCartTotals.vue'
import type { SShoppingCartDrawerProps, SShoppingCartEmits } from '../shoppingCart.types'

defineOptions({ inheritAttrs: false })
withDefaults(defineProps<SShoppingCartDrawerProps>(), {
  title: 'Shopping cart',
  checkoutLabel: 'Checkout',
})
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<SShoppingCartEmits & { close: [event: Event] }>()
defineSlots<{ actions?(): unknown }>()
</script>

<template>
  <SDrawer v-bind="$attrs" v-model:open="open" side="right" :title="title" @close="emit('close', $event)">
    <ShoppingCartItems
      :items="items"
      :heading-level="3"
      compact
      @quantity-change="(id, quantity) => emit('quantityChange', id, quantity)"
      @remove="emit('remove', $event)"
    />
    <div class="mt-6 border-t border-solid border-line pt-5">
      <ShoppingCartTotals :summary="summary" />
      <SButton
        class="mt-5"
        variant="solid"
        full-width
        :disabled="checkoutDisabled || !items.length"
        :loading="checkoutLoading"
        @click="emit('checkout')"
      >{{ checkoutLabel }}</SButton>
      <slot name="actions" />
      <SButton class="mt-2" variant="ghost" full-width @click="open = false">Continue shopping</SButton>
    </div>
  </SDrawer>
</template>
