<script setup lang="ts">
import { computed, shallowRef, useTemplateRef } from 'vue'
import SButton from './SButton.vue'
import SDialog from './SDialog.vue'
import SIcon from './SIcon.vue'
import type { SImageGalleryItem, SImageGalleryProps } from './SImageGallery.types'

const props = withDefaults(defineProps<SImageGalleryProps>(), {
  variant: 'featured', label: 'Photo gallery', openLabel: 'Open photo', previousLabel: 'Previous photo', nextLabel: 'Next photo', closeLabel: 'Close gallery', emptyLabel: 'No photos to display.', navigationLabel: 'Photo navigation',
})
const root = useTemplateRef<HTMLUListElement>('root')
const open = shallowRef(false)
const selected = shallowRef(0)
const viewerImages = shallowRef<readonly SImageGalleryItem[]>([])
const photo = computed(() => viewerImages.value[selected.value])
const position = computed(() => props.formatPosition?.(selected.value + 1, viewerImages.value.length) ?? `Photo ${selected.value + 1} of ${viewerImages.value.length}`)
let trigger: HTMLElement | undefined
function show(index: number, event?: MouseEvent) {
  if (!props.images[index]) return
  viewerImages.value = props.images.map(image => ({ ...image }))
  selected.value = index
  trigger = event?.currentTarget as HTMLElement | undefined
  trigger?.focus({ preventScroll: true })
  open.value = true
}
function move(direction: number) { selected.value = Math.max(0, Math.min(viewerImages.value.length - 1, selected.value + direction)) }
function closed() {
  if (trigger && !trigger.isConnected) root.value?.focus({ preventScroll: true })
  trigger = undefined
  viewerImages.value = []
  selected.value = 0
}
</script>

<template>
  <div class="min-w-0">
    <p v-if="!images.length" role="status" class="m-0 rounded-2xl bg-surface p-6 text-sm text-content-muted">{{ emptyLabel }}</p>
    <ul ref="root" role="list" :aria-label="label" tabindex="-1" class="m-0 grid min-w-0 list-none gap-4 rounded-2xl p-0" :class="variant === 'grid' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-[2fr_1fr]'">
      <li v-for="(image, index) in images" :key="image.id" class="min-w-0" :class="{ 'sm:row-span-2': variant === 'featured' && index === 0 && images.length > 1 }">
        <button type="button" :aria-label="`${openLabel}: ${image.label}`" class="relative block h-full w-full min-w-0 cursor-pointer overflow-hidden rounded-2xl border-0 bg-surface p-0 text-start text-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" :class="variant === 'grid' || index === 0 ? 'aspect-[4/3]' : 'aspect-[16/9]'" @click="show(index, $event)">
          <img :src="image.src" alt="" :width="image.width" :height="image.height" :loading="index === 0 ? 'eager' : 'lazy'" class="absolute inset-0 h-full w-full object-cover transition-transform duration-300 motion-safe:hover:scale-[1.025]" />
          <span class="absolute bottom-3 start-3 end-3 flex items-center justify-between gap-2 rounded-xl bg-canvas/95 px-3 py-2 text-xs font-medium"><span class="min-w-0 wrap-anywhere">{{ image.label }}</span><span aria-hidden="true">↗</span></span>
        </button>
      </li>
    </ul>
    <SDialog v-model:open="open" :title="photo?.label" :description="description" :close-label="closeLabel" size="xl" style="max-width: min(90rem, calc(100vw - 2rem))" @close="closed">
      <figure v-if="photo" class="m-0"><img :src="photo.src" :alt="photo.alt" :width="photo.width" :height="photo.height" class="max-h-[calc(100dvh-16rem)] w-full rounded-2xl object-contain" /><figcaption v-if="photo.caption" class="mt-4 text-sm leading-6 text-content-muted">{{ photo.caption }}</figcaption></figure>
      <div role="group" :aria-label="navigationLabel" class="mt-5 flex items-center justify-between gap-3"><SButton variant="outline" size="sm" :disabled="selected === 0" :aria-label="previousLabel" @click="move(-1)"><SIcon name="chevronLeft" class="size-4" /></SButton><p role="status" class="m-0 text-xs text-content-muted">{{ position }}</p><SButton variant="outline" size="sm" :disabled="selected >= viewerImages.length - 1" :aria-label="nextLabel" @click="move(1)"><SIcon name="chevronRight" class="size-4" /></SButton></div>
    </SDialog>
  </div>
</template>
