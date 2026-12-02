<script setup lang="ts">
import { computed, useId } from 'vue'
import StoreNavigationLinks from './StoreNavigationLinks.vue'
import type { SStoreNavigationGroup, SStoreNavigationLink } from '../storeNavigation.types'

const props = defineProps<{ group: SStoreNavigationGroup; currentHref?: string; stacked?: boolean }>()
const emit = defineEmits<{ select: [link: SStoreNavigationLink, event: MouseEvent] }>()
const id = useId()
const features = computed(() => {
  const featured = props.group.featured
  return featured ? 'href' in featured ? [featured] : featured : []
})
</script>

<template>
  <div class="grid gap-6" :class="{ 'grid-cols-2 gap-8': !stacked && features.length }">
    <div class="grid content-start gap-x-6 gap-y-5" :class="{ 'grid-cols-2': !stacked }">
      <section v-for="section in group.sections" :key="section.id" :aria-labelledby="`${id}-${section.id}`">
        <p :id="`${id}-${section.id}`" class="m-0 mb-2 px-3 text-sm font-semibold">{{ section.label }}</p>
        <StoreNavigationLinks :links="section.links" :current-href="currentHref" vertical @select="(link, event) => emit('select', link, event)" />
      </section>
    </div>
    <div v-if="features.length" class="grid content-start gap-3 lg:gap-5" :class="{ 'grid-cols-2': features.length > 1 }">
      <a
        v-for="feature in features"
        :key="feature.href"
        :href="feature.href"
        :aria-current="feature.href === currentHref ? 'page' : undefined"
        class="group block min-w-0 self-start rounded-xl text-content no-underline hover:text-primary-content focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
        @click="emit('select', feature, $event)"
      >
        <span class="block overflow-hidden rounded-xl bg-surface-muted">
          <img :src="feature.image.src" :alt="feature.image.alt" :width="feature.image.width" :height="feature.image.height" class="block aspect-[4/3] h-auto w-full object-cover transition-transform group-hover:scale-105 motion-reduce:transition-none" />
        </span>
        <span class="mt-2 flex items-center justify-between gap-2 text-sm font-semibold wrap-anywhere">{{ feature.label }} <span aria-hidden="true" class="shrink-0">→</span></span>
      </a>
    </div>
  </div>
</template>
