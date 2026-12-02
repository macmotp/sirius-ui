<script setup lang="ts">
import { SCard } from '@macmotp/sirius-ui-vue'
import type { SProductFeatureItem } from '../productFeatures.types'

defineProps<{
  features: readonly SProductFeatureItem[]
  headingLevel: number
  layout: 'intro' | 'wide' | 'tabs'
}>()
</script>

<template>
  <ul role="list" class="m-0 grid list-none gap-5 p-0" :class="{ 'sm:grid-cols-2': layout === 'intro' }">
    <li v-for="(feature, index) in features" :key="feature.id" class="min-w-0">
      <SCard class="h-full" :bento="index % 2 === 0 ? 'top-left' : 'top-right'">
        <div
          class="grid min-w-0 gap-4"
          :class="{
            'items-center lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8': layout === 'wide' && index % 2 === 0,
            'items-center lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-8': layout === 'wide' && index % 2 !== 0,
            'items-center md:grid-cols-2 md:gap-7': layout === 'tabs',
          }"
        >
          <img
            :src="feature.image.src"
            :alt="feature.image.alt"
            :width="feature.image.width"
            :height="feature.image.height"
            loading="lazy"
            decoding="async"
            class="block h-auto w-full rounded-xl bg-surface-muted object-cover"
            :class="layout === 'wide' ? ['aspect-video lg:aspect-[5/2]', { 'lg:order-last': index % 2 !== 0 }] : 'aspect-[3/2]'"
          />
          <div class="min-w-0">
            <component :is="`h${headingLevel}`" class="m-0 text-lg font-semibold tracking-tight wrap-anywhere">{{ feature.title }}</component>
            <p class="m-0 mt-2 text-sm leading-relaxed text-content-muted wrap-anywhere">{{ feature.description }}</p>
          </div>
        </div>
      </SCard>
    </li>
  </ul>
</template>
