<script setup lang="ts">
import { SButton, SCheckbox } from '@macmotp/sirius-ui-vue'
import type { SCategoryFilterGroup } from '../categoryFilters.types'

defineProps<{ groups: readonly SCategoryFilterGroup[] }>()
const draft = defineModel<readonly string[]>({ required: true })
const emit = defineEmits<{ apply: [] }>()

function toggle(value: string, checked: boolean) {
  draft.value = checked ? [...draft.value, value] : draft.value.filter(option => option !== value)
}
</script>

<template>
  <form class="grid gap-5" @submit.prevent="emit('apply')">
    <fieldset v-for="group in groups" :key="group.id" class="m-0 min-w-0 border-0 p-0">
      <legend class="mb-2 p-0 text-sm font-semibold text-content wrap-anywhere">{{ group.label }}</legend>
      <div class="grid gap-2">
        <SCheckbox
          v-for="option in group.options"
          :key="option.value"
          :label="option.label"
          :disabled="option.disabled"
          :model-value="draft.includes(option.value)"
          @update:model-value="toggle(option.value, $event)"
        />
      </div>
    </fieldset>
    <div class="grid gap-2 border-t border-solid border-line pt-4">
      <SButton type="submit" variant="solid" full-width>Apply filters</SButton>
      <SButton type="button" variant="ghost" full-width :disabled="!draft.length" @click="draft = []">Reset selections</SButton>
    </div>
  </form>
</template>
