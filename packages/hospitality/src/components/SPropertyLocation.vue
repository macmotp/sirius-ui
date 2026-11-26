<script setup lang="ts">
import { useId } from 'vue'
import type { SPropertyLocationProps } from '../hospitality.types'
withDefaults(defineProps<SPropertyLocationProps>(), { headingLevel: 2 })
defineSlots<{ map?(): unknown; actions?(): unknown; default?(): unknown }>()
const id = useId()
</script>

<template>
  <section :aria-labelledby="id" class="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
    <div class="grid items-start gap-10 lg:gap-16" :class="{ 'lg:grid-cols-[1.2fr_1fr]': $slots.map }">
      <div v-if="$slots.map" class="min-w-0 overflow-hidden rounded-2xl bg-surface ring-1 ring-inset ring-line"><slot name="map" /></div>
      <div class="min-w-0"><component :is="`h${headingLevel}`" :id="id" class="m-0 text-3xl font-semibold tracking-tight text-content wrap-anywhere sm:text-4xl">{{ title }}</component><p v-if="description" class="mt-5 mb-0 max-w-xl text-base leading-7 text-content-muted">{{ description }}</p>
        <address v-if="address?.length" class="mt-6 text-base leading-7 text-content not-italic"><p v-for="(line, index) in address" :key="index" class="m-0 wrap-anywhere">{{ line }}</p></address>
        <dl v-if="details?.length" class="mt-7 mb-0 grid gap-5"><div v-for="detail in details" :key="detail.id" class="min-w-0"><dt class="text-sm font-semibold text-content">{{ detail.label }}</dt><dd class="ms-0 mt-1 text-sm leading-7 text-content-muted wrap-anywhere">{{ detail.value }}</dd></div></dl>
        <div v-if="$slots.default" class="mt-6 text-sm leading-7 text-content-muted"><slot /></div><div v-if="$slots.actions" class="mt-7 flex flex-wrap items-center gap-3"><slot name="actions" /></div>
      </div>
    </div>
  </section>
</template>
