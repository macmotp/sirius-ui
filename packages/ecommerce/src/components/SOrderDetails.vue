<script setup lang="ts">
import { SCard } from '@macmotp/sirius-ui-vue'
import OrderDelivery from './OrderDelivery.vue'
import ShoppingCartTotals from './ShoppingCartTotals.vue'
import type { SOrderDetailsProps } from '../order.types'

defineProps<SOrderDetailsProps>()
defineSlots<{ actions?(): unknown }>()
</script>

<template>
  <div class="grid min-w-0 gap-5 font-sans text-content sm:gap-6">
    <div class="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-b border-solid border-line pb-4">
      <dl class="m-0 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm">
        <div class="flex flex-wrap gap-x-2">
          <dt class="text-content-muted">Order number</dt>
          <dd class="m-0 font-semibold wrap-anywhere">{{ orderNumber }}</dd>
        </div>
        <div class="flex flex-wrap gap-x-2">
          <dt class="text-content-muted">Placed on</dt>
          <dd class="m-0 font-semibold"><time :datetime="placedAt.datetime">{{ placedAt.label }}</time></dd>
        </div>
      </dl>
      <div v-if="$slots.actions" class="flex flex-wrap gap-2"><slot name="actions" /></div>
    </div>

    <div class="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,23rem)] lg:gap-6">
      <div class="grid min-w-0 gap-4 lg:gap-6">
        <OrderDelivery :delivery="delivery" />
        <SCard class="min-w-0">
          <template #header><h2 class="m-0 text-lg font-semibold">Items in this order</h2></template>
          <ul role="list" class="m-0 grid list-none divide-y divide-solid divide-line p-0">
            <li v-for="item in items" :key="item.id" class="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-3 py-3 first:pt-0 last:pb-0 sm:gap-4 sm:py-4">
              <img :src="item.imageSrc" :alt="item.imageAlt" loading="lazy" width="80" height="80" class="block size-14 rounded-xl bg-surface-muted object-cover sm:size-20" />
              <div class="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div class="min-w-0">
                  <h3 class="m-0 text-base font-semibold wrap-anywhere">
                    <a v-if="item.href" :href="item.href" class="text-content underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">{{ item.name }}</a>
                    <template v-else>{{ item.name }}</template>
                  </h3>
                  <p v-if="item.details" class="m-0 mt-1 text-sm text-content-muted wrap-anywhere">{{ item.details }}</p>
                  <p class="m-0 mt-1 text-sm text-content-muted wrap-anywhere">Qty {{ item.quantity }} · {{ item.unitPrice }} each</p>
                </div>
                <p class="m-0 text-sm font-semibold tabular-nums wrap-anywhere">{{ item.lineTotal }}</p>
              </div>
            </li>
          </ul>
        </SCard>
      </div>

      <SCard bento="bottom-left" class="min-w-0">
        <template #header><h2 class="m-0 text-lg font-semibold">Billing summary</h2></template>
        <dl v-if="billingAddress?.length || paymentMethod" class="m-0 mb-5 grid gap-4 border-b border-solid border-line pb-5 text-sm">
          <div v-if="billingAddress?.length">
            <dt class="font-semibold">Billing address</dt>
            <dd class="m-0 mt-1 text-content-muted">
              <span v-for="(line, index) in billingAddress" :key="index" class="block wrap-anywhere">{{ line }}</span>
            </dd>
          </div>
          <div v-if="paymentMethod">
            <dt class="font-semibold">Payment method</dt>
            <dd class="m-0 mt-1 text-content-muted wrap-anywhere">{{ paymentMethod }}</dd>
          </div>
        </dl>
        <ShoppingCartTotals :summary="summary" />
      </SCard>
    </div>
  </div>
</template>
