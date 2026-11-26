<script setup lang="ts">
import { SIcon } from '@macmotp/sirius-ui-vue'
import type { SAmenity, SAmenityListProps } from '../hospitality.types'
withDefaults(defineProps<SAmenityListProps>(), { columns: 1 })
defineSlots<{ icon?(props: { amenity: SAmenity }): unknown }>()
</script>

<template>
  <ul role="list" :aria-label="label" class="m-0 grid min-w-0 list-none gap-x-6 gap-y-3 p-0" :class="{ 'sm:grid-cols-2': columns === 2 }">
    <li v-for="amenity in items" :key="amenity.id" class="flex min-w-0 items-start gap-3 text-sm leading-6 text-content"><span aria-hidden="true" class="mt-1 inline-flex size-4 shrink-0 items-center justify-center text-primary-content [&>svg]:size-full"><slot name="icon" :amenity="amenity"><SIcon name="check" class="size-full" /></slot></span><div class="min-w-0"><span class="wrap-anywhere">{{ amenity.label }}</span><p v-if="amenity.description" class="m-0 text-xs leading-5 text-content-muted">{{ amenity.description }}</p></div></li>
  </ul>
</template>
