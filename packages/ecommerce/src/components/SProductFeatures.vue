<script setup lang="ts">
import { computed, useId } from 'vue'
import { SCard, STabs } from '@macmotp/sirius-ui-vue'
import ProductFeatureStories from './ProductFeatureStories.vue'
import type { SProductFeaturesProps } from '../productFeatures.types'

const props = defineProps<SProductFeaturesProps>()
const titleId = useId()
const headingLevel = computed(() => props.headingLevel ?? 2)
</script>

<template>
  <section :aria-labelledby="titleId" class="min-w-0 font-sans text-content">
    <header class="mb-6 max-w-3xl">
      <component :is="`h${headingLevel}`" :id="titleId" class="m-0 text-2xl font-semibold tracking-tight wrap-anywhere sm:text-3xl">
        {{ props.title }}
      </component>
      <p v-if="props.description" class="m-0 mt-3 leading-relaxed text-content-muted wrap-anywhere">{{ props.description }}</p>
    </header>

    <template v-if="props.variant === 'specs'">
      <img
        v-if="props.image"
        :src="props.image.src"
        :alt="props.image.alt"
        :width="props.image.width"
        :height="props.image.height"
        loading="lazy"
        decoding="async"
        class="block aspect-video h-auto w-full rounded-2xl bg-surface-muted object-cover sm:aspect-[3/1]"
      />
      <SCard bento="top-right" :class="{ 'mx-3 -mt-5 shadow-sm [--sirius-surface:var(--sirius-surface-muted)] sm:mx-8 sm:-mt-10': props.image }">
        <dl class="m-0 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="spec in props.specs" :key="spec.id" class="min-w-0 border-t border-solid border-line pt-3">
            <dt class="font-semibold wrap-anywhere">{{ spec.label }}</dt>
            <dd class="m-0 mt-1 text-sm leading-relaxed text-content-muted wrap-anywhere">{{ spec.value }}</dd>
          </div>
        </dl>
      </SCard>
    </template>

    <STabs v-else-if="props.variant === 'tabs'" :items="props.tabs" :label="props.title">
      <template #panel="{ item }">
        <ProductFeatureStories class="mt-4" :features="item.features" :heading-level="headingLevel + 1" layout="tabs" />
      </template>
    </STabs>

    <ProductFeatureStories v-else :features="props.features" :heading-level="headingLevel + 1" :layout="props.variant" />
  </section>
</template>
