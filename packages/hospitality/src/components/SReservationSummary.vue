<script setup lang="ts">
import { useId } from 'vue'
import { SCard } from '@macmotp/sirius-ui-vue'
import type { SReservationSummaryProps } from '../hospitality.types'
withDefaults(defineProps<SReservationSummaryProps>(), { title: 'Your stay', totalLabel: 'Total', headingLevel: 2 })
defineSlots<{ actions?(): unknown; footer?(): unknown }>()
const id = useId()
</script>

<template>
  <section :aria-labelledby="id"><SCard>
    <component :is="`h${headingLevel}`" :id="id" class="m-0 text-lg font-semibold text-content">{{ title }}</component>
    <p class="mt-5 mb-0 text-base font-semibold text-content">{{ roomName }}</p>
    <p v-if="datesLabel" class="mt-2 mb-0 text-sm leading-6 text-content-muted">{{ datesLabel }}</p>
    <p v-if="guestsLabel" class="mt-1 mb-0 text-sm leading-6 text-content-muted">{{ guestsLabel }}</p>
    <dl v-if="lines?.length" class="mt-6 mb-0 space-y-3 border-t border-line pt-5"><div v-for="line in lines" :key="line.id" class="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm leading-6"><dt class="text-content-muted">{{ line.label }}</dt><dd class="m-0 font-medium text-content">{{ line.value }}</dd></div></dl>
    <div class="mt-6 flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-5"><span class="text-sm font-medium text-content">{{ totalLabel }}</span><span class="text-2xl font-semibold tracking-tight text-content">{{ total }}</span></div>
    <p v-if="notice" class="mt-4 mb-0 text-xs leading-6 text-content-muted">{{ notice }}</p>
    <div v-if="$slots.actions" class="mt-6"><slot name="actions" /></div><div v-if="$slots.footer" class="mt-4 text-xs leading-6 text-content-muted"><slot name="footer" /></div>
  </SCard></section>
</template>
