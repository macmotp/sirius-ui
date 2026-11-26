<script setup lang="ts">
import { computed, nextTick, shallowRef, useTemplateRef } from 'vue'
import { SButton, SField, SInput, SSelect } from '@macmotp/sirius-ui-vue'
import type { SStaySearchLabels, SStaySearchProps, SStaySearchValue } from '../hospitality.types'
import { stayDateValue, stayNights } from '../stayDates'

const props = withDefaults(defineProps<SStaySearchProps>(), { maxAdults: 6, maxChildren: 4, processing: false, disabled: false, formLabel: 'Find your stay' })
const value = defineModel<SStaySearchValue>({ required: true })
const emit = defineEmits<{ submit: [value: SStaySearchValue] }>()
const root = useTemplateRef<HTMLFormElement>('root')
const issues = shallowRef<Partial<Record<keyof SStaySearchValue, string>>>({})
const copy = computed<SStaySearchLabels>(() => ({ checkIn: 'Check-in', checkOut: 'Check-out', adults: 'Adults', children: 'Children', submit: 'Explore rooms', dateRequired: 'Choose a valid date.', dateOrder: 'Check-out must be after check-in.', guestsInvalid: 'Choose a valid number of guests.', errorSummary: 'Check the highlighted stay details.', ...props.labels }))
const adultOptions = computed(() => Array.from({ length: Math.max(1, Math.floor(props.maxAdults)) }, (_, index) => ({ value: String(index + 1), label: String(index + 1) })))
const childOptions = computed(() => Array.from({ length: Math.max(0, Math.floor(props.maxChildren)) + 1 }, (_, index) => ({ value: String(index), label: String(index) })))
function update<K extends keyof SStaySearchValue>(key: K, next: SStaySearchValue[K]) {
  value.value = { ...value.value, [key]: next }
  issues.value = { ...issues.value, [key]: undefined }
}
async function submit() {
  if (props.processing || props.disabled) return
  const next = { ...value.value }
  const errors: typeof issues.value = {}
  if (stayDateValue(next.checkIn) === undefined || (props.minDate && next.checkIn < props.minDate)) errors.checkIn = copy.value.dateRequired
  if (stayDateValue(next.checkOut) === undefined) errors.checkOut = copy.value.dateRequired
  else if (!stayNights(next.checkIn, next.checkOut)) errors.checkOut = copy.value.dateOrder
  if (!Number.isInteger(next.adults) || next.adults < 1 || next.adults > props.maxAdults) errors.adults = copy.value.guestsInvalid
  if (!Number.isInteger(next.children) || next.children < 0 || next.children > props.maxChildren) errors.children = copy.value.guestsInvalid
  issues.value = errors
  if (Object.keys(errors).length) {
    await nextTick()
    root.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  emit('submit', next)
}
</script>

<template>
  <form ref="root" :aria-label="formLabel" :aria-busy="processing || undefined" class="rounded-2xl bg-canvas p-5 text-content shadow-sm ring-1 ring-inset ring-line sm:p-6" @submit.prevent="submit">
    <div class="grid items-end gap-4 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_.7fr_.7fr_auto]">
      <SField v-slot="{ control }" :label="copy.checkIn" :error="issues.checkIn" required><SInput v-bind="control" :model-value="value.checkIn" type="date" name="check-in" :min="minDate" :disabled="disabled || processing" @update:model-value="update('checkIn', $event)" /></SField>
      <SField v-slot="{ control }" :label="copy.checkOut" :error="issues.checkOut" required><SInput v-bind="control" :model-value="value.checkOut" type="date" name="check-out" :min="value.checkIn || minDate" :disabled="disabled || processing" @update:model-value="update('checkOut', $event)" /></SField>
      <SField v-slot="{ control }" :label="copy.adults" :error="issues.adults" required><SSelect v-bind="control" :model-value="String(value.adults)" name="adults" :options="adultOptions" :disabled="disabled || processing" @update:model-value="update('adults', Number($event))" /></SField>
      <SField v-slot="{ control }" :label="copy.children" :error="issues.children"><SSelect v-bind="control" :model-value="String(value.children)" name="children" :options="childOptions" :disabled="disabled || processing" @update:model-value="update('children', Number($event))" /></SField>
      <SButton type="submit" :loading="processing" :disabled="disabled || processing" class="min-h-10 sm:col-span-2 xl:col-span-1">{{ copy.submit }}</SButton>
    </div>
    <p v-if="Object.values(issues).some(Boolean)" role="alert" class="mt-4 mb-0 text-sm text-danger-content">{{ copy.errorSummary }}</p><p v-if="error" role="alert" class="mt-4 mb-0 text-sm text-danger-content">{{ error }}</p>
  </form>
</template>
