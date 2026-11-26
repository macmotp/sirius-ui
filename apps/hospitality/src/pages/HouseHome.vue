<script setup lang="ts">
import { SButton } from '@macmotp/sirius-ui-vue'
import { SAmenityList, SStaySearch } from '@macmotp/sirius-ui-hospitality'
import type { SStaySearchValue } from '@macmotp/sirius-ui-hospitality'
import { SWebsiteCta, SWebsiteHero, SWebsiteSection } from '@macmotp/sirius-ui-website'
import HouseRoomGrid from '../components/HouseRoomGrid.vue'
import { houseAmenities, rooms } from '../data'
import { propertyToday } from '../stay'
const stay = defineModel<SStaySearchValue>({ required: true })
defineProps<{ searchError?: string }>()
const emit = defineEmits<{ search: [value: SStaySearchValue] }>()
</script>

<template>
  <SWebsiteHero title-id="house-page-title" title="A little space to slow down." eyebrow="Three rooms. A warm welcome. A quieter rhythm." description="Leave the rush behind. A small, thoughtful guesthouse for long breakfasts, days outdoors, and the simple pleasure of feeling at home.">
    <template #title>A little space<br />to <span class="font-serif italic text-primary-content">slow down.</span></template>
    <template #actions><SButton href="#rooms" size="lg">Find your favorite room <span aria-hidden="true" class="ms-2">↗</span></SButton><SButton href="#home/house" variant="ghost" size="lg">Meet the house</SButton></template>
    <template #media><figure class="relative m-0"><img src="/images/garden-room.jpg" alt="An illustrative guest room with a large bed, warm light, and soft furnishings." width="1600" height="1200" fetchpriority="high" class="aspect-[5/4] w-full rounded-2xl object-cover" /><figcaption class="absolute bottom-5 start-5 end-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-canvas/95 px-4 py-3 text-xs text-content shadow-sm"><span>Room to rest. Time to yourself.</span><span class="font-medium">Acme House / 01</span></figcaption></figure></template>
  </SWebsiteHero>
  <div class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><SStaySearch v-model="stay" :min-date="propertyToday()" :error="searchError" form-label="Explore an example stay at Acme House" @submit="emit('search', $event)" /><p class="mt-3 mb-0 text-xs leading-6 text-content-muted">Enquiries only · Example dates and rates · Availability is confirmed by the host.</p></div>
  <SWebsiteSection id="home/house" tabindex="-1" title="A small house, with room for the good things." eyebrow="Make yourself at home" description="An independent guesthouse concept, inspired by the warmth of a B&B and the freedom of a few days away.">
    <div class="grid items-center gap-10 lg:grid-cols-2"><img src="/images/breakfast.jpg" alt="An illustrative breakfast plate with toast, a fried egg, and grilled tomato." width="1600" height="1067" loading="lazy" class="aspect-[4/3] w-full rounded-2xl object-cover" /><div><p class="mt-0 mb-7 text-lg leading-8 text-content-muted">There is no packed itinerary here. Start with breakfast, take the scenic route, and return to a place that feels easy. Three individual rooms, a little garden, and a welcome that leaves you space to be yourself.</p><SAmenityList :items="houseAmenities" :columns="2" label="What makes the stay comfortable" /></div></div>
  </SWebsiteSection>
  <SWebsiteSection title="Three rooms. Find the one that feels like you." eyebrow="Stay a little" description="Each room has its own character, with the same attention to everyday comfort."><template #aside><SButton href="#rooms" variant="ghost">Explore all rooms <span aria-hidden="true" class="ms-2">↗</span></SButton></template><HouseRoomGrid :rooms="rooms" /></SWebsiteSection>
  <SWebsiteSection id="home/location" tabindex="-1" title="Take the long way back." eyebrow="Around the house" description="A fictional Mediterranean setting for a very real kind of wish: fewer plans, more room to explore."><template #aside><SButton href="#location" variant="ghost">Location &amp; getting here <span aria-hidden="true" class="ms-2">↗</span></SButton></template><div class="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]"><img src="/images/coast.jpg" alt="Waves moving towards an open coastline." width="1600" height="1067" loading="lazy" class="aspect-[16/10] w-full rounded-2xl object-cover" /><div><p class="mt-0 text-lg leading-8 text-content-muted">Slow walks, a morning by the water, a little discovery around the next corner. The best days don’t always need a schedule.</p><p class="mb-0 text-sm leading-7 text-content-muted">Ask your host for a favorite local walk, a quiet spot by the water, or a good place for an unhurried lunch. The exact arrival details are part of a confirmed stay.</p></div></div></SWebsiteSection>
  <SWebsiteCta title="A few days away, just for you." description="Explore the rooms and send an enquiry when you find your favorite. A warm welcome starts with a conversation."><template #actions><SButton href="#rooms" size="lg">Explore a stay</SButton></template></SWebsiteCta>
</template>
