<script setup lang="ts">
import { useId } from 'vue'
import type { SProductColor } from '../productOverview.types'

defineProps<{ colors: readonly SProductColor[] }>()
const color = defineModel<string>({ required: true })
const name = `${useId()}-color`
</script>

<template>
  <fieldset v-if="colors.length" class="m-0 min-w-0 border-0 p-0">
    <legend class="mb-2 p-0 text-sm font-semibold">Color</legend>
    <div class="flex flex-wrap gap-x-3 gap-y-2">
      <label
        v-for="option in colors"
        :key="option.id"
        class="relative inline-flex max-w-full items-center gap-3 rounded-xl p-1 text-sm leading-snug has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus"
        :class="option.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'"
      >
        <input v-model="color" :name="name" :value="option.id" :disabled="option.disabled" type="radio" class="peer sr-only" />
        <span
          aria-hidden="true"
          class="size-9 shrink-0 rounded-full border border-solid border-line-strong peer-checked:outline-2 peer-checked:outline-offset-2"
          :style="{ backgroundColor: option.swatch, outlineColor: option.swatch }"
        ></span>
        <span class="min-w-0 font-normal wrap-anywhere peer-checked:font-bold">{{ option.label }}</span>
      </label>
    </div>
  </fieldset>
</template>
