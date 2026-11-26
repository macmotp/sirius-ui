<script setup lang="ts">
import { SButton, SEmptyState } from '@macmotp/sirius-ui-vue'
import { SStaySearch } from '@macmotp/sirius-ui-hospitality'
import type { SStaySearchValue } from '@macmotp/sirius-ui-hospitality'
import { SWebsiteHero, SWebsiteSection } from '@macmotp/sirius-ui-website'
import HouseRoomGrid from '../components/HouseRoomGrid.vue'
import type { HouseRoom } from '../data'
import { guestLabel, stayDates, propertyToday } from '../stay'
const stay = defineModel<SStaySearchValue>({ required: true })
defineProps<{ rooms: readonly HouseRoom[]; issuedStay?: SStaySearchValue; searchError?: string }>()
const emit = defineEmits<{ search: [value: SStaySearchValue]; clear: [] }>()
</script>

<template>
  <SWebsiteHero title-id="house-page-title" title="Your own little corner of the house." eyebrow="Our rooms" variant="centered" description="Three individual rooms, each with its own character. Choose the space that fits your stay, then ask the host about availability." />
  <div class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><SStaySearch v-model="stay" :min-date="propertyToday()" :error="searchError" @submit="emit('search', $event)" /></div>
  <SWebsiteSection title="Rooms to consider" :description="issuedStay ? `${stayDates(issuedStay)} · ${guestLabel(issuedStay)} · Matches are based on capacity, not live availability.` : 'Illustrative starting rates. The host confirms availability and the final quote.'">
    <template v-if="issuedStay" #aside><SButton variant="ghost" @click="emit('clear')">Show all rooms</SButton></template>
    <p role="status" class="mt-0 mb-6 text-sm text-content-muted">{{ rooms.length }} {{ rooms.length === 1 ? 'room' : 'rooms' }} {{ issuedStay ? 'fit this party. Availability is on request.' : 'to explore. Availability is on request.' }}</p>
    <HouseRoomGrid v-if="rooms.length" :rooms="rooms" /><SEmptyState v-else title="No single room fits this party" description="This example property has rooms for up to three guests. Adjust your party size to explore a single-room stay."><template #actions><SButton variant="outline" @click="emit('clear')">Reset the example search</SButton></template></SEmptyState>
  </SWebsiteSection>
</template>
