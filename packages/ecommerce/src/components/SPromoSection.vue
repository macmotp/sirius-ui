<script setup lang="ts">
import { useId } from 'vue'
import { SButton, SCard, SIcon } from '@macmotp/sirius-ui-vue'
import type { SPromoSectionProps } from '../promoSection.types'

withDefaults(defineProps<SPromoSectionProps>(), {
  variant: 'fade',
  headingLevel: 2,
  testimonialsLabel: 'What customers say',
  collectionsLabel: 'Featured collections',
  offersLabel: 'Current offers',
})

const headingId = useId()
const layouts = {
  fade: 'isolate px-6 pb-10 pt-40 text-center sm:px-12 sm:pb-14 sm:pt-52',
  banner: 'isolate flex min-h-96 items-end bg-neutral-950 px-6 py-10 text-white sm:items-center sm:px-12 sm:py-16 lg:px-16',
  overlap: 'isolate bg-neutral-950 px-6 pb-24 pt-14 text-center text-white sm:px-12 sm:pb-32 sm:pt-20',
  split: 'grid bg-surface lg:min-h-96 lg:grid-cols-2',
}
</script>

<template>
  <section :aria-labelledby="headingId" class="overflow-hidden rounded-2xl border border-solid border-line bg-canvas font-sans text-content">
    <nav v-if="variant === 'split' && offers?.length" :aria-label="offersLabel" class="border-b border-line">
      <ul role="list" class="m-0 grid list-none divide-y divide-line p-0 sm:grid-flow-col sm:auto-cols-fr sm:divide-x sm:divide-y-0">
        <li v-for="offer in offers" :key="offer.id" class="min-w-0">
          <a :href="offer.href" class="group flex h-full items-center justify-between gap-3 px-5 py-3 text-content no-underline hover:bg-surface-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus sm:px-6 sm:py-4">
            <span class="min-w-0">
              <span class="block text-sm font-semibold wrap-anywhere">{{ offer.label }}</span>
              <span v-if="offer.description" class="mt-0.5 block text-xs leading-relaxed text-content-muted wrap-anywhere">{{ offer.description }}</span>
            </span>
            <SIcon name="chevronRight" class="size-4 shrink-0 text-primary-content" />
          </a>
        </li>
      </ul>
    </nav>

    <div class="relative" :class="layouts[variant]">
      <div v-if="variant !== 'split'" class="absolute inset-x-0 top-0 -z-10 overflow-hidden" :class="variant === 'fade' ? 'h-60 sm:h-72' : 'bottom-0'">
        <img :src="image.src" :alt="image.alt" :width="image.width" :height="image.height" class="block size-full object-cover" />
        <div
          v-if="variant === 'fade'"
          aria-hidden="true"
          class="absolute inset-0 bg-linear-to-b from-transparent via-canvas/95 via-65% to-canvas"
        />
        <div v-else aria-hidden="true" class="absolute inset-0 bg-black/70" :class="{ 'lg:bg-transparent lg:bg-linear-to-r lg:from-black/90 lg:via-black/70 lg:via-55% lg:to-black/15': variant === 'banner' }" />
      </div>

      <div class="min-w-0" :class="{
        'mx-auto max-w-2xl': variant === 'fade' || variant === 'overlap',
        'max-w-xl': variant === 'banner',
        'self-center p-6 sm:p-12 lg:p-14': variant === 'split',
      }">
        <component :is="'h' + headingLevel" :id="headingId" class="m-0 text-3xl font-semibold leading-tight tracking-tight text-balance wrap-anywhere sm:text-4xl lg:text-5xl">
          {{ title }}
        </component>
        <p v-if="description" class="mt-3 mb-0 text-base leading-relaxed wrap-anywhere sm:text-lg" :class="variant === 'banner' || variant === 'overlap' ? 'text-white/90' : 'text-content-muted'">
          {{ description }}
        </p>
        <SButton :href="action.href" color="primary" variant="solid" class="mt-6 text-on-primary!">
          {{ action.label }}
          <template #trailing><SIcon name="chevronRight" /></template>
        </SButton>
      </div>

      <img
        v-if="variant === 'split'"
        :src="image.src"
        :alt="image.alt"
        :width="image.width"
        :height="image.height"
        class="block h-56 w-full bg-surface-muted object-cover sm:h-80 lg:absolute lg:inset-y-0 lg:end-0 lg:h-full lg:w-1/2"
      />
    </div>

    <section v-if="variant === 'fade' && testimonials?.length" :aria-labelledby="`${headingId}-testimonials`" class="border-t border-line px-6 py-8 sm:px-10 sm:py-10">
      <component :is="'h' + (headingLevel + 1)" :id="`${headingId}-testimonials`" class="m-0 text-lg font-semibold">{{ testimonialsLabel }}</component>
      <ul role="list" class="mt-5 mb-0 grid list-none gap-3 p-0 md:grid-cols-3">
        <li v-for="testimonial in testimonials" :key="testimonial.id" class="min-w-0">
          <SCard class="h-full">
            <figure class="m-0">
              <blockquote class="m-0 text-sm leading-relaxed text-content">
                <p class="m-0 wrap-anywhere">“{{ testimonial.quote }}”</p>
              </blockquote>
              <figcaption class="mt-3 text-xs font-medium text-content-muted wrap-anywhere">{{ testimonial.attribution }}</figcaption>
            </figure>
          </SCard>
        </li>
      </ul>
    </section>

    <section v-if="variant === 'overlap' && collections?.length" :aria-labelledby="`${headingId}-collections`" class="relative -mt-14 px-5 pb-6 sm:-mt-18 sm:px-8 sm:pb-8">
      <component :is="'h' + (headingLevel + 1)" :id="`${headingId}-collections`" class="sr-only">{{ collectionsLabel }}</component>
      <ul role="list" class="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="collection in collections" :key="collection.id" class="min-w-0">
          <a :href="collection.href" class="group flex h-full flex-col overflow-hidden rounded-2xl border border-solid border-line bg-surface text-content no-underline shadow-sm hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
            <span class="block overflow-hidden bg-surface-muted">
              <img :src="collection.image.src" :alt="collection.image.alt" :width="collection.image.width" :height="collection.image.height" class="block aspect-[3/2] h-auto w-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105" />
            </span>
            <span class="flex items-start justify-between gap-3 p-4">
              <span class="min-w-0">
                <span class="block text-sm font-semibold wrap-anywhere">{{ collection.label }}</span>
                <span v-if="collection.description" class="mt-1 block text-xs leading-relaxed text-content-muted wrap-anywhere">{{ collection.description }}</span>
              </span>
              <SIcon name="chevronRight" class="size-4 shrink-0 text-primary-content" />
            </span>
          </a>
        </li>
      </ul>
    </section>
  </section>
</template>
