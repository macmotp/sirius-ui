<script setup lang="ts">
import { computed } from 'vue'
import { SImageGallery } from '@macmotp/sirius-ui-vue'
const props = defineProps<{ images: readonly { src: string; alt: string; label: string }[] }>()
const images = computed(() => props.images.map(image => ({ ...image, id: image.src, width: 1600, height: 1067 })))
</script>

<template>
  <SImageGallery :images="images" label="Acme House room photos" description="Illustrative photography for the fictional Acme House." />
</template>
