<script setup lang="ts">
import { computed } from 'vue'
import { SButton } from '@macmotp/sirius-ui-vue'
import { SReservationSummary } from '@macmotp/sirius-ui-hospitality'
import type { SStaySearchValue } from '@macmotp/sirius-ui-hospitality'
import type { HouseRoom } from '../data'
import { estimateStay, guestLabel, stayDates } from '../stay'
const props = defineProps<{ room: HouseRoom; stay: SStaySearchValue; enquiry?: boolean }>()
const estimate = computed(() => estimateStay(props.room, props.stay))
</script>

<template>
  <SReservationSummary title="Your stay estimate" :room-name="room.name" :dates-label="stayDates(stay)" :guests-label="guestLabel(stay)" :lines="estimate?.lines" total-label="Illustrative total" :total="estimate?.total ?? 'Choose a suitable stay'" notice="This is an example estimate, not a reservation. The host must confirm availability, the final rate, and any additional charges.">
    <template v-if="!enquiry || !estimate" #actions><SButton v-if="!enquiry && estimate" :href="`#enquire/${room.id}`" full-width>Enquire about this stay</SButton><SButton v-else-if="!estimate" href="#rooms" variant="outline" full-width>Adjust dates or guests</SButton></template>
    <template #footer>No payment is collected in this preview.</template>
  </SReservationSummary>
</template>
