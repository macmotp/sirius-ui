<script setup lang="ts">
import { SButton, SCard, SGrid } from '@macmotp/sirius-ui-vue'
import { SPropertyLocation } from '@macmotp/sirius-ui-hospitality'
import { SWebsiteCta, SWebsiteHero, SWebsiteSection } from '@macmotp/sirius-ui-website'
import HouseMapPreview from '../components/HouseMapPreview.vue'
const details = [
  { id: 'arrival', label: 'Before you arrive', value: 'Let the host know how you’re travelling and your expected arrival time, so the last part of the journey feels easy.' },
  { id: 'address', label: 'Your arrival details', value: 'For a real stay, use the exact address and directions supplied by the property. This concept has no real address.' },
]
const travel = [
  { title: 'Arriving by car', text: 'Use the host’s confirmed arrival instructions for the final part of the journey. Ask about the best place to stop and unload before setting off.' },
  { title: 'Travelling without a car', text: 'Tell the host your planned arrival point. They can help explain the local options and the final part of the journey.' },
  { title: 'Parking and access', text: 'Check parking availability, vehicle restrictions, and any access arrangements with the host before arrival.' },
]
</script>

<template>
  <SWebsiteHero title-id="house-page-title" title="Getting here is part of slowing down." eyebrow="Around here & getting here" variant="centered" description="A quieter setting, a little time outdoors, and a thoughtful start to your stay. Here’s the kind of arrival information a small property can share." />
  <SPropertyLocation title="Find your way to the house." description="Acme House is an imagined Mediterranean guesthouse. The map is an illustration, so there is no real pin or directions link to follow." :address="['Acme House', 'A fictional Mediterranean setting']" :details="details">
    <template #map><HouseMapPreview /></template><template #actions><SButton href="#rooms">Plan an example stay</SButton><SButton href="#location/arrival" variant="ghost">Arrival information <span aria-hidden="true" class="ms-2">↓</span></SButton></template>
  </SPropertyLocation>
  <SWebsiteSection id="location/arrival" tabindex="-1" title="Make the last part feel easy." eyebrow="Getting here" description="Exact routes and transport details depend on the real property. These are illustrative arrival notes, rather than directions to a real destination.">
    <SGrid :columns="3"><SCard v-for="item in travel" :key="item.title"><h3 class="mt-0 mb-4 text-lg font-semibold">{{ item.title }}</h3><p class="m-0 text-sm leading-7 text-content-muted">{{ item.text }}</p></SCard></SGrid>
  </SWebsiteSection>
  <SWebsiteSection id="location/access" tabindex="-1" title="A few things to ask before you travel." eyebrow="A comfortable arrival"><div class="grid items-start gap-8 lg:grid-cols-2"><div><h3 class="mt-0 mb-4 text-xl font-semibold">Your arrival, your pace.</h3><p class="mt-0 mb-5 text-base leading-8 text-content-muted">Example check-in is from 15:00 and check-out is by 11:00. If your plans look different, discuss them with the host before your stay.</p><p class="m-0 text-sm leading-7 text-content-muted">Need step-free access, a particular room arrangement, or help with another access requirement? Ask before booking so the host can confirm what is suitable. This preview makes no accessibility or transport guarantees about a real property.</p></div><figure class="m-0"><img src="/images/coast.jpg" alt="Waves moving towards an open coastline, used as an illustrative setting." width="1600" height="1067" loading="lazy" class="aspect-[16/10] w-full rounded-2xl object-cover" /><figcaption class="mt-3 text-xs leading-6 text-content-muted">A little inspiration for time outdoors. Illustrative photography.</figcaption></figure></div></SWebsiteSection>
  <SWebsiteCta title="A room, a few days, a little room to breathe." description="Explore the rooms and use the enquiry preview to ask about a stay."><template #actions><SButton href="#rooms" size="lg">Find your favorite room</SButton><SButton href="#gallery" variant="ghost" size="lg">See the photos <span aria-hidden="true" class="ms-2">↗</span></SButton></template></SWebsiteCta>
</template>
