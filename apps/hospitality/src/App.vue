<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, shallowRef, watchEffect } from 'vue'
import { SButton, SSelect, SSwitch } from '@macmotp/sirius-ui-vue'
import { SWebsiteFooter, SWebsiteHeader, SWebsiteLayout } from '@macmotp/sirius-ui-website'
import type { SStaySearchValue } from '@macmotp/sirius-ui-hospitality'
import HouseBrand from './components/HouseBrand.vue'
import HouseHome from './pages/HouseHome.vue'
import HouseRooms from './pages/HouseRooms.vue'
import HouseRoom from './pages/HouseRoom.vue'
import HouseEnquiry from './pages/HouseEnquiry.vue'
import HousePhotos from './pages/HousePhotos.vue'
import HouseLocation from './pages/HouseLocation.vue'
import { exampleStay, navigation, rooms } from './data'
import { resolveDestination } from './routes'
import { validateExampleStay } from './stay'
import type { EnquiryDraft } from './enquiry.types'

const destination = shallowRef('home')
const route = computed(() => resolveDestination(destination.value))
const stay = shallowRef<SStaySearchValue>({ ...exampleStay })
const issuedStay = shallowRef<SStaySearchValue>()
const searchError = shallowRef('')
const selectedStay = computed(() => issuedStay.value ?? exampleStay)
const enquiry = shallowRef<EnquiryDraft>({ name: '', email: '', phone: '', message: '' })
const dark = shallowRef(false)
const primary = shallowRef('teal')
const background = shallowRef('stone')
const matchingRooms = computed(() => issuedStay.value ? rooms.filter(room => room.capacity >= issuedStay.value!.adults + issuedStay.value!.children) : rooms)
function search(value: SStaySearchValue) {
  searchError.value = validateExampleStay(value) ?? ''
  if (searchError.value) return
  issuedStay.value = { ...value }
  window.location.hash = 'rooms'
}
function clearSearch() { stay.value = { ...exampleStay }; issuedStay.value = undefined; searchError.value = '' }
function readLocation() {
  const next = window.location.hash.slice(1) || 'home'
  if (next === 'house-content' || next === destination.value) return
  destination.value = next
  void nextTick(() => {
    const target = document.getElementById(route.value.anchor ?? 'house-content')
    target?.focus({ preventScroll: true })
    if (route.value.anchor) target?.scrollIntoView({ behavior: 'instant', block: 'start' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  })
}
onMounted(() => { readLocation(); window.addEventListener('hashchange', readLocation) })
onBeforeUnmount(() => window.removeEventListener('hashchange', readLocation))
watchEffect(() => {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.theme = dark.value ? 'dark' : 'light'
  document.documentElement.dataset.siriusColor = primary.value
  document.documentElement.dataset.siriusBackground = background.value
  document.title = `${route.value.title} · Acme House`
})
</script>

<template>
  <div class="border-b border-line bg-surface px-5 py-2 sm:px-8 lg:px-10"><div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3"><p class="m-0 text-xs text-content-muted"><a href="http://127.0.0.1:5200" class="rounded font-semibold text-content no-underline">Sirius UI</a><span class="mx-2">/</span>Hospitality preview · Fictional property · Enquiries only</p><div role="group" aria-label="Hospitality appearance" class="flex flex-wrap items-center gap-3"><label for="house-primary" class="sr-only">Accent color</label><SSelect id="house-primary" v-model="primary" :options="['teal', 'emerald', 'cyan', 'indigo', 'pink', 'orange'].map(value => ({ value, label: value }))" size="sm" class="w-24" /><label for="house-background" class="sr-only">Background palette</label><SSelect id="house-background" v-model="background" :options="['mist', 'slate', 'stone'].map(value => ({ value, label: value }))" size="sm" class="w-24" /><SSwitch v-model="dark" label="Dark" size="sm" /></div></div></div>
  <SWebsiteLayout content-id="house-content" main-labelledby="house-page-title">
    <template #header="{ contentId }"><SWebsiteHeader :items="navigation" :current="route.current" :navigation-key="destination" :content-id="contentId"><template #brand><HouseBrand /></template><template #actions><SButton href="#rooms" variant="outline" size="sm">Plan your stay <span aria-hidden="true" class="ms-2">↗</span></SButton></template></SWebsiteHeader></template>
    <HouseHome v-if="route.page === 'home'" v-model="stay" :search-error="searchError" @search="search" />
    <HouseRooms v-else-if="route.page === 'rooms'" v-model="stay" :rooms="matchingRooms" :issued-stay="issuedStay" :search-error="searchError" @search="search" @clear="clearSearch" />
    <HousePhotos v-else-if="route.page === 'gallery'" />
    <HouseLocation v-else-if="route.page === 'location'" />
    <HouseRoom v-else-if="route.page === 'room' && route.room" :key="route.room.id" :room="route.room" :stay="selectedStay" />
    <HouseEnquiry v-else-if="route.room" :key="route.room.id" v-model="enquiry" :room="route.room" :stay="selectedStay" />
    <template #footer><SWebsiteFooter variant="centered" :items="[{ id: 'home', label: 'The house', href: '#home' }, { id: 'rooms', label: 'Our rooms', href: '#rooms' }, { id: 'gallery', label: 'Gallery', href: '#gallery' }, { id: 'location', label: 'Getting here', href: '#location' }]"><template #brand><HouseBrand /></template><p class="m-0">Three rooms. A warm welcome. A quieter rhythm.</p><template #bottom><p class="m-0">© 2026 Acme House · A fictional SiriusUI hospitality concept.</p><p class="mt-2 mb-0">Photography and rates are illustrative. No reservation or payment service is connected.</p></template></SWebsiteFooter></template>
  </SWebsiteLayout>
</template>
