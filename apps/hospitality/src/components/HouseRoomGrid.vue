<script setup lang="ts">
import { SButton, SGrid } from '@macmotp/sirius-ui-vue'
import { SAmenityList, SRoomCard } from '@macmotp/sirius-ui-hospitality'
import type { HouseRoom } from '../data'
import { money } from '../stay'
defineProps<{ rooms: readonly HouseRoom[] }>()
</script>

<template>
  <SGrid :columns="3" class="gap-7">
    <SRoomCard v-for="room in rooms" :key="room.id" :title="room.name" :href="`#room/${room.id}`" :description="room.shortDescription" :image-src="room.image" :image-alt="room.imageAlt" :capacity-label="`Up to ${room.capacity} guests · ${room.area}`" :rate-label="`From ${money(room.nightlyRate)} / night`" status-label="On request">
      <template #amenities><SAmenityList :items="room.features.slice(0, 2)" /></template>
      <template #actions><SButton :href="`#enquire/${room.id}`" variant="outline" full-width>Ask about this room <span aria-hidden="true" class="ms-2">↗</span></SButton></template>
    </SRoomCard>
  </SGrid>
</template>
