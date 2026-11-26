<script setup lang="ts">
import type { SRoomCardProps } from '../hospitality.types'
withDefaults(defineProps<SRoomCardProps>(), { headingLevel: 3, linkAs: 'a', imageAlt: '' })
defineSlots<{ media?(): unknown; amenities?(): unknown; actions?(): unknown }>()
</script>

<template>
  <article class="relative flex h-full min-w-0 flex-col rounded-2xl bg-surface text-content ring-1 ring-inset ring-line">
    <div v-if="$slots.media || imageSrc" class="aspect-[4/3] overflow-hidden rounded-t-2xl bg-surface-muted"><slot name="media"><img v-if="imageSrc" :src="imageSrc" :alt="imageAlt" loading="lazy" class="h-full w-full object-cover" /></slot></div>
    <div class="flex min-w-0 flex-1 flex-col p-6">
      <p v-if="capacityLabel || statusLabel" class="mt-0 mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-content-muted"><span v-if="capacityLabel">{{ capacityLabel }}</span><span v-if="statusLabel" class="rounded-full bg-canvas px-2.5 py-1 ring-1 ring-inset ring-line">{{ statusLabel }}</span></p>
      <component :is="`h${headingLevel}`" class="m-0 text-xl leading-7 font-semibold tracking-tight"><component :is="linkAs" :href="href" class="rounded text-content no-underline after:absolute after:inset-0 after:rounded-2xl hover:text-primary-content focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-focus">{{ title }}</component></component>
      <p v-if="description" class="mt-3 mb-0 text-sm leading-7 text-content-muted">{{ description }}</p>
      <div v-if="$slots.amenities" class="mt-5"><slot name="amenities" /></div>
      <div class="mt-auto pt-6"><p v-if="rateLabel" class="m-0 text-base font-semibold text-content">{{ rateLabel }}</p><div v-if="$slots.actions" class="relative z-10 mt-4"><slot name="actions" /></div></div>
    </div>
  </article>
</template>
