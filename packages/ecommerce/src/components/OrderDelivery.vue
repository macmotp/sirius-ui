<script setup lang="ts">
import { computed } from 'vue'
import { SBadge, SCard, SProgress } from '@macmotp/sirius-ui-vue'
import type { SOrderDelivery, SOrderStatus } from '../order.types'

const { delivery } = defineProps<{ delivery: SOrderDelivery }>()
const stages = [
  { status: 'placed', label: 'Order placed' },
  { status: 'processing', label: 'Processing' },
  { status: 'shipped', label: 'Shipped' },
  { status: 'delivered', label: 'Delivered' },
] satisfies { status: SOrderStatus; label: string }[]
const currentIndex = computed(() => stages.findIndex(stage => stage.status === delivery.status))
const currentStage = computed(() => stages[currentIndex.value])
</script>

<template>
  <SCard bento="top-right">
    <template #header>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="m-0 text-lg font-semibold">Delivery</h2>
        <SBadge v-if="currentStage" variant="soft">{{ currentStage.label }}</SBadge>
      </div>
    </template>
    <div v-if="currentStage" class="grid gap-3">
      <SProgress
        label="Order progress"
        :value="currentIndex + 1"
        :max="stages.length"
        :value-text="`${currentStage.label}, step ${currentIndex + 1} of ${stages.length}`"
        :show-label="false"
      />
      <ol role="list" aria-label="Delivery stages" class="m-0 grid list-none grid-cols-4 gap-2 p-0 text-xs sm:text-sm">
        <li
          v-for="(stage, index) in stages"
          :key="stage.status"
          :aria-current="index === currentIndex ? 'step' : undefined"
          class="min-w-0 wrap-anywhere"
          :class="index <= currentIndex ? 'font-semibold text-primary-content' : 'text-content-muted'"
        >{{ stage.label }}</li>
      </ol>
    </div>
    <dl
      v-if="delivery.method || delivery.estimate || delivery.address?.length || delivery.email || delivery.tracking"
      class="m-0 mt-5 grid gap-x-6 gap-y-4 border-t border-solid border-line pt-5 text-sm sm:grid-cols-2"
    >
      <div v-if="delivery.address?.length" class="min-w-0">
        <dt class="font-semibold">Shipping address</dt>
        <dd class="m-0 mt-1 text-content-muted">
          <span v-for="(line, index) in delivery.address" :key="index" class="block wrap-anywhere">{{ line }}</span>
        </dd>
      </div>
      <div v-if="delivery.method || delivery.estimate" class="min-w-0">
        <dt class="font-semibold">Delivery method</dt>
        <dd class="m-0 mt-1 text-content-muted wrap-anywhere">
          <span v-if="delivery.method" class="block">{{ delivery.method }}</span>
          <span v-if="delivery.estimate" class="block">{{ delivery.estimate }}</span>
        </dd>
      </div>
      <div v-if="delivery.email" class="min-w-0">
        <dt class="font-semibold">Shipping updates</dt>
        <dd class="m-0 mt-1 text-content-muted wrap-anywhere">{{ delivery.email }}</dd>
      </div>
      <div v-if="delivery.tracking" class="min-w-0">
        <dt class="font-semibold">Tracking number</dt>
        <dd class="m-0 mt-1 font-medium wrap-anywhere">
          <a v-if="delivery.tracking.href" :href="delivery.tracking.href" class="text-primary-content underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">{{ delivery.tracking.number }}</a>
          <template v-else>{{ delivery.tracking.number }}</template>
        </dd>
      </div>
    </dl>
  </SCard>
</template>
