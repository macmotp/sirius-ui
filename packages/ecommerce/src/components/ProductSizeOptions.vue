<script setup lang="ts">
import { useId } from 'vue'
import type { SProductSize } from '../productOverview.types'

defineProps<{ sizes: readonly SProductSize[] }>()
defineSlots<{ default?(): unknown }>()
const size = defineModel<string>({ required: true })
const name = `${useId()}-size`
</script>

<template>
  <fieldset v-if="sizes.length" class="m-0 min-w-0 border-0 p-0">
    <legend class="mb-2 text-sm font-semibold">Size</legend>
    <div class="flex flex-wrap gap-2">
      <label v-for="option in sizes" :key="option.id" class="relative inline-flex">
        <input v-model="size" :name="name" :value="option.id" :disabled="option.disabled" type="radio" class="peer sr-only" />
        <span class="cursor-pointer rounded-control border border-solid border-line-strong px-4 py-2 text-sm peer-checked:border-primary-content peer-checked:bg-primary-soft peer-checked:font-semibold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus peer-disabled:cursor-not-allowed peer-disabled:line-through peer-disabled:opacity-50">
          {{ option.label }}<span v-if="option.disabled" class="sr-only"> (unavailable)</span>
        </span>
      </label>
    </div>
    <slot />
  </fieldset>
</template>
