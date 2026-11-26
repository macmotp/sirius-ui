<script setup lang="ts">
import { computed, nextTick, shallowRef, useTemplateRef } from 'vue'
import { SAlert, SButton, SField, SForm, SInput, STextarea } from '@macmotp/sirius-ui-vue'
import type { SStaySearchValue } from '@macmotp/sirius-ui-hospitality'
import HouseStaySummary from '../components/HouseStaySummary.vue'
import type { HouseRoom } from '../data'
import type { EnquiryDraft } from '../enquiry.types'
import { estimateStay } from '../stay'
const props = defineProps<{ room: HouseRoom; stay: SStaySearchValue }>()
const draft = defineModel<EnquiryDraft>({ required: true })
const errors = shallowRef<Record<string, string>>({})
const previewed = shallowRef(false)
const root = useTemplateRef<HTMLElement>('root')
const canEnquire = computed(() => !!estimateStay(props.room, props.stay))
function update(key: keyof EnquiryDraft, value: string) { draft.value = { ...draft.value, [key]: value }; previewed.value = false; errors.value = { ...errors.value, [key]: '' } }
async function submit() {
  if (!canEnquire.value) return
  errors.value = { ...(!draft.value.name.trim() ? { name: 'Tell us your name.' } : {}), ...(!draft.value.email.trim() ? { email: 'Enter your email address.' } : {}) }
  if (Object.keys(errors.value).length) { await nextTick(); root.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(); return }
  previewed.value = true
  await nextTick()
  root.value?.querySelector<HTMLElement>('[role="status"]')?.focus()
}
</script>

<template>
  <div ref="root" class="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
    <SButton :href="`#room/${room.id}`" variant="ghost" size="sm" class="mb-7"><span aria-hidden="true" class="me-2">←</span> Back to {{ room.name }}</SButton>
    <header class="mb-10 max-w-2xl"><p class="mt-0 mb-3 text-xs font-medium tracking-widest text-primary-content uppercase">Enquire, without the hurry</p><h1 id="house-page-title" class="m-0 text-4xl font-semibold tracking-tight sm:text-5xl">A little note to the house.</h1><p class="mt-5 mb-0 text-base leading-8 text-content-muted">Tell us who’s coming and anything you’d like to ask. In a real enquiry journey, the host would reply to confirm availability and the final price. Sending an enquiry does not reserve a room.</p></header>
    <div class="grid items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
      <div>
        <SAlert v-if="!canEnquire" role="alert" color="warning" title="Adjust this stay first" class="mb-6">Choose dates between 2 and 30 nights and a party that fits this room. <SButton href="#rooms" variant="ghost" size="sm">Change stay details</SButton></SAlert>
        <SAlert v-if="previewed" role="status" tabindex="-1" color="success" title="Your enquiry preview is ready" class="mb-6">No request was sent, no payment was taken, and no room was reserved. Your draft remains available below.</SAlert>
        <SForm :columns="2" aria-label="Enquire about your example stay" @submit.prevent="submit">
          <SField v-slot="{ control }" label="Your name" :error="errors.name" required full-width><SInput v-bind="control" :model-value="draft.name" name="name" autocomplete="name" maxlength="100" :disabled="!canEnquire" @update:model-value="update('name', $event)" /></SField>
          <SField v-slot="{ control }" label="Email address" :error="errors.email" required><SInput v-bind="control" :model-value="draft.email" name="email" type="email" autocomplete="email" :spellcheck="false" autocapitalize="none" maxlength="254" :disabled="!canEnquire" @update:model-value="update('email', $event)" /></SField>
          <SField v-slot="{ control }" label="Phone (optional)"><SInput v-bind="control" :model-value="draft.phone" name="phone" type="tel" autocomplete="tel" maxlength="40" :disabled="!canEnquire" @update:model-value="update('phone', $event)" /></SField>
          <SField v-slot="{ control }" label="Anything you’d like us to know?" description="Arrival plans, a question about the room, or something that would make your stay easier." full-width><STextarea v-bind="control" :model-value="draft.message" name="message" :rows="5" maxlength="3000" :disabled="!canEnquire" @update:model-value="update('message', $event)" /></SField>
          <template #actions><div class="flex w-full flex-wrap items-center justify-between gap-5"><p class="m-0 max-w-sm text-xs leading-6 text-content-muted">Local preview only. Your details stay in this session and are not stored or sent.</p><SButton type="submit" :disabled="!canEnquire">Preview enquiry <span aria-hidden="true" class="ms-2">↗</span></SButton></div></template>
        </SForm>
      </div>
      <div class="lg:sticky lg:top-6"><HouseStaySummary :room="room" :stay="stay" enquiry /></div>
    </div>
  </div>
</template>
