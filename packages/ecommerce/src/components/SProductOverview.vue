<script setup lang="ts">
import { computed, shallowRef, useId } from 'vue'
import { SAccordion, SBadge, SButton, SPopover } from '@macmotp/sirius-ui-vue'
import ProductColorOptions from './ProductColorOptions.vue'
import ProductGallery from './ProductGallery.vue'
import ProductIcon from './ProductIcon.vue'
import ProductSizeOptions from './ProductSizeOptions.vue'
import ProductStars from './ProductStars.vue'
import type { SProductDetail, SProductOverviewProps, SProductSelection, SProductShareChannel } from '../productOverview.types'

const props = withDefaults(defineProps<SProductOverviewProps>(), {
  colors: () => [],
  sizes: () => [],
  details: () => [],
  defaultOpenDetails: () => ['features'],
  headingLevel: 1,
  addLabel: 'Add to cart',
})
const color = defineModel<string>('color', { default: '' })
const size = defineModel<string>('size', { default: '' })
const favorite = defineModel<boolean | null>('favorite', { default: null })
const emit = defineEmits<{ add: [selection: SProductSelection]; share: [channel: SProductShareChannel] }>()
defineSlots<{
  actions?(): unknown
  'size-guide'?(): unknown
  detail?(props: { item: SProductDetail; index: number }): unknown
}>()

const id = useId()
const openDetails = shallowRef([...props.defaultOpenDetails])
const sizeGuideLabel = 'What size should I buy?'
const shareChannels = [
  { name: 'Facebook', channel: 'facebook' },
  { name: 'Instagram', channel: 'instagram' },
] as const
const availableShareChannels = computed(() => shareChannels.filter(({ channel }) => props.shareLinks?.[channel] !== undefined))
const detailHeadingLevel = computed(() => (props.headingLevel + 1) as 2 | 3 | 4 | 5 | 6)
const average = computed(() => {
  const value = props.rating?.average ?? 0
  return Number.isFinite(value) ? Math.min(5, Math.max(0, value)) : 0
})
const ratingText = computed(() => Number(average.value.toFixed(1)))
const reviewLabel = computed(() => {
  const count = props.rating?.count ?? 0
  return `${count} ${count === 1 ? 'review' : 'reviews'}`
})
const canAdd = computed(() =>
  !props.addDisabled && !props.adding &&
  (!props.colors.length || props.colors.some(option => option.id === color.value && !option.disabled)) &&
  (!props.sizes.length || props.sizes.some(option => option.id === size.value && !option.disabled)),
)

function add() {
  if (canAdd.value) emit('add', { color: props.colors.length ? color.value : '', size: props.sizes.length ? size.value : '' })
}
</script>

<template>
  <section :aria-labelledby="`${id}-title`" class="grid min-w-0 items-start gap-8 font-sans text-content md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
    <ProductGallery :images="images" />

    <div class="min-w-0">
      <div v-if="promotion" class="mb-3"><SBadge color="warning">{{ promotion }}</SBadge></div>
      <component :is="`h${headingLevel}`" :id="`${id}-title`" class="m-0 text-3xl font-semibold tracking-tight wrap-anywhere sm:text-4xl">
        {{ title }}
      </component>

      <div class="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span class="text-2xl font-semibold tabular-nums"><span v-if="originalPrice" class="sr-only">Sale price </span>{{ price }}</span>
        <span v-if="originalPrice" class="text-sm text-content-muted"><span class="sr-only">Original price </span><s>{{ originalPrice }}</s></span>
      </div>

      <div v-if="rating" class="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <ProductStars v-if="rating.count > 0" :rating="average" />
        <span v-if="rating.count > 0" class="font-semibold">{{ ratingText }}<span class="sr-only"> out of 5 stars</span></span>
        <a v-if="rating.href && rating.count > 0" :href="rating.href" class="rounded-sm text-primary-content underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Read all {{ reviewLabel }}</a>
        <span v-else class="text-content-muted">{{ rating.count > 0 ? reviewLabel : 'No reviews yet' }}</span>
      </div>

      <p v-if="description" class="m-0 mt-5 leading-7 text-content-muted">{{ description }}</p>

      <form class="mt-6 grid gap-5" @submit.prevent="add">
        <ProductColorOptions v-model="color" :colors="colors" />

        <ProductSizeOptions v-model="size" :sizes="sizes">
          <SButton v-if="sizeGuideHref" :href="sizeGuideHref" variant="ghost" size="sm" class="mt-1">
            <template #leading><ProductIcon name="help" /></template>
            {{ sizeGuideLabel }}
          </SButton>
          <SPopover v-else-if="$slots['size-guide']" :title="sizeGuideLabel">
            <template #trigger="{ trigger }">
              <SButton v-bind="trigger" variant="ghost" size="sm" class="mt-1">
                <template #leading><ProductIcon name="help" /></template>
                {{ sizeGuideLabel }}
              </SButton>
            </template>
            <slot name="size-guide" />
          </SPopover>
        </ProductSizeOptions>

        <div class="flex flex-wrap items-center gap-3">
          <SButton type="submit" size="lg" :disabled="!canAdd" :loading="adding">{{ addLabel }}</SButton>
          <SButton
            v-if="favorite !== null"
            size="lg"
            :variant="favorite ? 'soft' : 'outline'"
            aria-label="Save to favorites"
            :aria-pressed="favorite"
            class="size-[3.125rem] !p-0"
            @click="favorite = !favorite"
          >
            <ProductIcon name="heart" class="size-5" :class="{ 'fill-current': favorite }" />
          </SButton>
          <slot name="actions" />
        </div>
      </form>

      <div v-if="availableShareChannels.length" role="group" aria-label="Share product" class="mt-4 flex flex-wrap items-center gap-2">
        <span class="me-1 text-sm font-semibold">Share</span>
        <SButton
          v-for="{ name, channel } in availableShareChannels"
          :key="channel"
          :href="shareLinks?.[channel] ?? undefined"
          size="sm"
          variant="ghost"
          :aria-label="shareLinks?.[channel] ? `Share on ${name}` : `Share via ${name}`"
          class="size-9 !p-0"
          @click="shareLinks?.[channel] === null && emit('share', channel)"
        >
          <ProductIcon :name="channel" class="size-5" />
        </SButton>
      </div>
    </div>

    <SAccordion v-if="details.length" v-model="openDetails" :items="details" :heading-level="detailHeadingLevel" multiple class="md:col-span-2">
      <template #default="{ item, index }">
        <slot name="detail" :item="item" :index="index">
          <p v-if="item.content" class="m-0 mb-3 whitespace-pre-line">{{ item.content }}</p>
          <ul v-if="item.items?.length" class="m-0 list-disc space-y-1 ps-5">
            <li v-for="detail in item.items" :key="detail">{{ detail }}</li>
          </ul>
        </slot>
      </template>
    </SAccordion>
  </section>
</template>
