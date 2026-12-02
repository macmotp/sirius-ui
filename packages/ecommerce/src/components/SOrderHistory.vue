<script setup lang="ts">
import { useId } from 'vue'
import { SBadge, SButton, SCard, SIcon } from '@macmotp/sirius-ui-vue'
import type { SOrderHistoryItem, SOrderHistoryProps } from '../order.types'

const { emptyLabel = 'You haven’t placed any orders yet.', headingLevel = 2 } = defineProps<SOrderHistoryProps>()
const emit = defineEmits<{ buyAgain: [orderNumber: string, itemId: SOrderHistoryItem['id']] }>()
const id = useId()
</script>

<template>
  <div class="grid min-w-0 gap-5 font-sans text-content sm:gap-6">
    <SCard v-if="!orders.length">
      <p class="m-0 text-sm text-content-muted">{{ emptyLabel }}</p>
    </SCard>
    <section
      v-for="(order, index) in orders"
      :key="order.orderNumber"
      :aria-labelledby="`${id}-${index}`"
      class="min-w-0"
    >
      <SCard bento="top-right">
        <template #header>
          <div class="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
            <div class="grid min-w-0 gap-2">
              <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
                <component :is="`h${headingLevel}`" :id="`${id}-${index}`" class="m-0 text-lg font-semibold wrap-anywhere">
                  Order {{ order.orderNumber }}
                </component>
                <SBadge :color="order.status.color" variant="soft" size="sm">{{ order.status.label }}</SBadge>
                <time v-if="order.status.date" :datetime="order.status.date.datetime" class="text-xs text-content-muted">{{ order.status.date.label }}</time>
              </div>
              <dl class="m-0 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <div class="flex flex-wrap gap-x-1.5">
                  <dt class="text-content-muted">Placed</dt>
                  <dd class="m-0"><time :datetime="order.placedAt.datetime">{{ order.placedAt.label }}</time></dd>
                </div>
                <div class="flex flex-wrap gap-x-1.5">
                  <dt class="text-content-muted">Total</dt>
                  <dd class="m-0 font-semibold tabular-nums wrap-anywhere">{{ order.total }}</dd>
                </div>
              </dl>
            </div>
            <div class="flex min-w-0 flex-wrap gap-2">
              <SButton :href="order.detailsHref" :aria-label="`View order ${order.orderNumber}`" variant="outline" size="sm">
                View order
                <template #trailing><SIcon name="chevronRight" /></template>
              </SButton>
              <SButton
                v-if="order.invoice"
                :href="order.invoice.href"
                :download="order.invoice.download"
                :aria-label="`${order.invoice.label ?? 'View invoice'} for order ${order.orderNumber}`"
                variant="ghost"
                size="sm"
              >
                <template #leading><SIcon name="file" /></template>
                {{ order.invoice.label ?? 'View invoice' }}
              </SButton>
            </div>
          </div>
        </template>

        <ul role="list" class="m-0 grid list-none divide-y divide-solid divide-line border-t border-solid border-line p-0">
          <li v-for="item in order.items" :key="item.id" class="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 py-4 last:pb-0 sm:gap-x-4 md:grid-cols-[auto_minmax(0,1fr)_auto]">
            <img :src="item.imageSrc" :alt="item.imageAlt" loading="lazy" width="80" height="80" class="block size-14 rounded-xl bg-surface-muted object-cover sm:size-20" />
            <div class="min-w-0">
              <component :is="`h${headingLevel + 1}`" class="m-0 font-semibold wrap-anywhere">
                <a v-if="item.href" :href="item.href" class="text-content underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">{{ item.name }}</a>
                <template v-else>{{ item.name }}</template>
              </component>
              <p v-if="item.details" class="m-0 mt-1 text-sm text-content-muted wrap-anywhere">{{ item.details }}</p>
              <p class="m-0 mt-1 flex flex-wrap gap-x-2 text-sm">
                <span class="text-content-muted">Qty {{ item.quantity }}</span>
                <span class="font-semibold tabular-nums wrap-anywhere">{{ item.lineTotal }}</span>
              </p>
            </div>
            <div v-if="item.buyAgain || item.similarHref" class="col-span-full flex flex-wrap gap-2 md:col-span-1 md:justify-end">
              <SButton v-if="item.buyAgain" :aria-label="`Buy again: ${item.name}`" variant="soft" size="sm" @click="emit('buyAgain', order.orderNumber, item.id)">Buy again</SButton>
              <SButton v-if="item.similarHref" :href="item.similarHref" :aria-label="`Shop similar products to ${item.name}`" variant="ghost" size="sm">Shop similar</SButton>
            </div>
          </li>
        </ul>
      </SCard>
    </section>
  </div>
</template>
