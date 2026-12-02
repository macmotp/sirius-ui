<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'
import { SButton, SDialog } from '@macmotp/sirius-ui-vue'
import ProductIcon from './ProductIcon.vue'
import type { SProductImage } from '../productOverview.types'

const props = defineProps<{ images: readonly SProductImage[] }>()
const selectedId = shallowRef<SProductImage['id']>()
const open = shallowRef(false)
const zoom = shallowRef(100)
const selected = computed(() => props.images.find(image => image.id === selectedId.value) ?? props.images[0])

watch(selected, image => {
  if (!image) open.value = false
})

function openImage(event: MouseEvent) {
  if (!selected.value) return
  const trigger = event.currentTarget as HTMLElement
  trigger.focus({ preventScroll: true })
  zoom.value = 100
  open.value = true
}

function changeZoom(step: number) {
  zoom.value = Math.min(250, Math.max(100, zoom.value + step))
}
</script>

<template>
  <div class="min-w-0">
    <figure v-if="selected" class="m-0">
      <button
        type="button"
        :aria-label="`Enlarge image: ${selected.alt || selected.label}`"
        aria-haspopup="dialog"
        class="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-solid border-line bg-surface p-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus"
        @click="openImage"
      >
        <img :src="selected.src" alt="" :width="selected.width" :height="selected.height" class="block aspect-square w-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.025]" />
        <span class="pointer-events-none absolute end-3 bottom-3 grid size-10 place-items-center rounded-full bg-canvas text-content shadow-sm motion-safe:transition-opacity [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:opacity-100">
          <ProductIcon name="magnifier" class="size-5" />
        </span>
      </button>
      <ul v-if="images.length > 1" role="list" aria-label="Product views" class="m-0 mt-3 flex list-none flex-wrap gap-3 p-0">
        <li v-for="image in images" :key="image.id">
          <button
            type="button"
            :aria-label="image.label"
            :aria-pressed="image.id === selected.id"
            class="block size-16 cursor-pointer overflow-hidden rounded-xl border border-solid border-line-strong bg-surface p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus aria-pressed:border-primary-content aria-pressed:ring-1 aria-pressed:ring-primary-content sm:size-20"
            @click="selectedId = image.id"
          >
            <img :src="image.src" alt="" class="block size-full object-cover" loading="lazy" />
          </button>
        </li>
      </ul>
      <figcaption class="mt-3">
        <span role="status" class="text-sm text-content-muted">{{ selected.caption ?? selected.label }}</span>
      </figcaption>
    </figure>
    <p v-else class="m-0 rounded-2xl bg-surface p-6 text-sm text-content-muted">No product images available.</p>

    <SDialog v-model:open="open" :title="selected?.label" size="xl" close-label="Close enlarged image">
      <div v-if="selected" class="grid gap-3">
        <div role="group" aria-label="Image zoom" class="flex items-center gap-2">
          <SButton variant="outline" size="sm" aria-label="Zoom out" :aria-disabled="zoom === 100" class="aria-disabled:opacity-50" @click="changeZoom(-50)">
            <ProductIcon name="zoomOut" class="size-4" />
          </SButton>
          <span role="status" class="min-w-12 text-center text-sm tabular-nums">{{ zoom }}%</span>
          <SButton variant="outline" size="sm" aria-label="Zoom in" :aria-disabled="zoom === 250" class="aria-disabled:opacity-50" @click="changeZoom(50)">
            <ProductIcon name="zoomIn" class="size-4" />
          </SButton>
        </div>
        <div
          :role="zoom > 100 ? 'region' : undefined"
          :aria-label="zoom > 100 ? 'Zoomed product image' : undefined"
          :tabindex="zoom > 100 ? 0 : undefined"
          class="max-h-[calc(100dvh-14rem)] min-w-0 overflow-auto rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <img
            :src="selected.zoomSrc ?? selected.src"
            :alt="selected.alt"
            class="block object-contain"
            :class="zoom > 100 ? 'max-w-none' : 'max-h-[calc(100dvh-14rem)] w-full'"
            :style="zoom > 100 ? { width: `${zoom}%` } : undefined"
          />
        </div>
      </div>
    </SDialog>
  </div>
</template>
