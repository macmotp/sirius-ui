<script setup lang="ts">
import { computed } from 'vue'
import { SButton } from '@macmotp/sirius-ui-vue'
import { SAmenityList } from '@macmotp/sirius-ui-hospitality'
import type { SStaySearchValue } from '@macmotp/sirius-ui-hospitality'
import HouseGallery from '../components/HouseGallery.vue'
import HouseStaySummary from '../components/HouseStaySummary.vue'
import type { HouseRoom } from '../data'
import { money } from '../stay'
const props = defineProps<{ room: HouseRoom; stay: SStaySearchValue }>()
const images = computed(() => [
  { src: props.room.image, alt: props.room.imageAlt, label: props.room.name },
  { src: '/images/breakfast.jpg', alt: 'An illustrative breakfast spread.', label: 'Breakfast, slowly' },
  { src: '/images/coast.jpg', alt: 'An open coast with waves moving towards the shore.', label: 'A little time outside' },
])
</script>

<template>
  <div class="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
    <SButton href="#rooms" variant="ghost" size="sm" class="mb-7"><span aria-hidden="true" class="me-2">←</span> All rooms</SButton>
    <header class="mb-8 flex flex-wrap items-end justify-between gap-5"><div><p class="mt-0 mb-3 text-xs font-medium tracking-widest text-primary-content uppercase">Your own corner of the house</p><h1 id="house-page-title" class="m-0 text-4xl font-semibold tracking-tight sm:text-5xl">{{ room.name }}</h1><p class="mt-4 mb-0 text-sm leading-7 text-content-muted">Up to {{ room.capacity }} guests · {{ room.bed }} · {{ room.area }}</p></div><p class="m-0 text-base font-medium">From {{ money(room.nightlyRate) }} <span class="text-sm font-normal text-content-muted">/ night</span></p></header>
    <HouseGallery :images="images" />
    <div class="mt-12 grid items-start gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
      <div class="space-y-10"><section aria-labelledby="room-story"><h2 id="room-story" class="mt-0 mb-4 text-2xl font-semibold tracking-tight">Settle in, your way.</h2><p class="m-0 text-base leading-8 text-content-muted">{{ room.description }}</p></section><section aria-labelledby="room-comforts" class="border-t border-line pt-8"><h2 id="room-comforts" class="mt-0 mb-6 text-xl font-semibold">The everyday comforts</h2><SAmenityList :items="room.features" :columns="2" /></section><section aria-labelledby="room-notes" class="border-t border-line pt-8"><h2 id="room-notes" class="mt-0 mb-4 text-xl font-semibold">A few things to know</h2><ul class="m-0 space-y-3 ps-5 text-sm leading-7 text-content-muted"><li>Example stays are between 2 and 30 nights.</li><li>Check-in from 15:00; check-out by 11:00.</li><li>Breakfast is included in the illustrative rate.</li><li>Send an enquiry first. Dates and prices are confirmed by the host.</li></ul></section></div>
      <div class="lg:sticky lg:top-6"><HouseStaySummary :room="room" :stay="stay" /></div>
    </div>
  </div>
</template>
