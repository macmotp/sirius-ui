<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { SButton, SImageGallery } from '@macmotp/sirius-ui-vue'
import { SWebsiteCta, SWebsiteHero } from '@macmotp/sirius-ui-website'
import { photoCategories, photosForCategory, type PhotoCategory } from '../gallery'
const category = shallowRef<PhotoCategory>('all')
const categoryLabel = computed(() => photoCategories.find(option => option.id === category.value)?.label)
const photos = computed(() => photosForCategory(category.value))
</script>

<template>
  <SWebsiteHero title-id="house-page-title" title="A few glimpses of a slower day." eyebrow="The house, in pictures" variant="centered" description="A room to come back to, a breakfast with no rush, and a little time outdoors. Take a closer look at the Acme House concept." />
  <section aria-label="Browse property photos" class="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24">
    <div role="group" aria-label="Filter photos" class="mb-5 flex flex-wrap gap-2"><SButton v-for="option in photoCategories" :key="option.id" :variant="category === option.id ? 'soft' : 'ghost'" :aria-pressed="category === option.id" @click="category = option.id">{{ option.label }}</SButton></div>
    <p role="status" class="mt-0 mb-6 text-sm text-content-muted">{{ photos.length }} {{ photos.length === 1 ? 'photo' : 'photos' }} · {{ categoryLabel }}</p>
    <SImageGallery :images="photos" variant="grid" label="Acme House photographs" description="Illustrative photography for the fictional Acme House." />
    <p class="mt-6 mb-0 text-xs leading-6 text-content-muted">Photographs illustrate this fictional preview and do not depict an actual Acme House. Use the named photo buttons to open the larger viewer.</p>
  </section>
  <SWebsiteCta title="Find the room that feels like you." description="Take a look at the rooms, choose your dates, and ask the host about a stay."><template #actions><SButton href="#rooms" size="lg">Explore the rooms</SButton><SButton href="#location" variant="ghost" size="lg">Around the house <span aria-hidden="true" class="ms-2">↗</span></SButton></template></SWebsiteCta>
</template>
