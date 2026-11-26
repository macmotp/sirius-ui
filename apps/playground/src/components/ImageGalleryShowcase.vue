<script setup lang="ts">
import { shallowRef } from 'vue'
import { SField, SImageGallery, SSelect } from '@macmotp/sirius-ui-vue'
const variant = shallowRef<'featured' | 'grid'>('featured')
function choose(value: string) { variant.value = value === 'grid' ? 'grid' : 'featured' }
function illustration(label: string, background: string) {
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"><rect width="640" height="480" fill="${background}"/><circle cx="460" cy="130" r="100" fill="white" opacity=".35"/><path d="M0 400 230 190l150 130 100-80 160 160v80H0Z" fill="white" opacity=".5"/><text x="48" y="420" font-family="sans-serif" font-size="32" fill="#243b39">${label}</text></svg>`)}`
}
const images = [
  { id: 'morning', src: illustration('Morning light', '#b4d6ca'), label: 'Morning light', alt: 'An abstract green landscape illustration.', caption: 'Placeholder artwork for the gallery demonstration.' },
  { id: 'garden', src: illustration('A little space', '#dccab7'), label: 'A little space', alt: 'An abstract sand-colored landscape illustration.' },
  { id: 'outside', src: illustration('Time outside', '#bed0df'), label: 'Time outside', alt: 'An abstract blue landscape illustration.' },
]
</script>

<template>
  <section aria-labelledby="image-gallery-title" class="mb-12"><h2 id="image-gallery-title" class="mb-3 text-xl font-semibold tracking-tight">Image gallery</h2><p class="mb-5 text-sm text-content-muted">Named photo buttons open a viewport-sized dialog with explicit navigation. The dialog uses the same overlay and focus behavior as other Sirius dialogs.</p><SField v-slot="{ control }" label="Gallery layout" class="mb-6 max-w-xs"><SSelect v-bind="control" :model-value="variant" :options="[{ value: 'featured', label: 'Featured image' }, { value: 'grid', label: 'Even grid' }]" @update:model-value="choose" /></SField><SImageGallery :images="images" :variant="variant" label="Placeholder illustration gallery" description="These are original placeholder illustrations." /><h3 class="mt-8 mb-4 text-base font-semibold">Empty collection</h3><SImageGallery :images="[]" label="Empty gallery example" /></section>
</template>
