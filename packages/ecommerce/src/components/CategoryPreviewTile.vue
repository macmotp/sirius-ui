<script setup lang="ts">
import { SButton, SCard } from '@macmotp/sirius-ui-vue'
import type { SCategoryPreviewItem, SCategoryPreviewVariant } from '../categoryPreview.types'

defineProps<{
  category: SCategoryPreviewItem
  variant: SCategoryPreviewVariant
  headingLevel: number
}>()
</script>

<template>
  <div v-if="variant === 'overlay'" class="grid rounded-4xl bg-surface-muted md:overflow-hidden">
    <div class="relative overflow-hidden rounded-4xl md:col-start-1 md:row-start-1 md:min-h-96">
      <img
        :src="category.imageSrc"
        :alt="category.imageAlt"
        loading="lazy"
        class="block aspect-[3/2] w-full object-cover object-[50%_64%] md:absolute md:inset-0 md:h-full"
      />
    </div>
    <SCard bento="top-left" class="isolate mx-3 -mt-8 mb-3 shadow-md [--sirius-surface:var(--sirius-surface-muted)] sm:mx-5 sm:mb-5 md:col-start-1 md:row-start-1 md:m-6 md:w-[min(45%,24rem)] md:self-end md:justify-self-end">
      <component :is="`h${headingLevel}`" class="m-0 text-2xl font-semibold tracking-tight wrap-anywhere sm:text-3xl">
        {{ category.name }}
      </component>
      <p v-if="category.description" class="mb-0 mt-2 text-base leading-relaxed wrap-anywhere">{{ category.description }}</p>
      <SButton :href="category.href" variant="soft" class="mt-4">Explore {{ category.name }}</SButton>
    </SCard>
  </div>

  <article v-else-if="variant === 'split'" class="flex h-full flex-col overflow-hidden rounded-4xl bg-surface ring-1 ring-inset ring-line">
    <img :src="category.imageSrc" :alt="category.imageAlt" loading="lazy" class="block aspect-[4/3] w-full bg-surface-muted object-cover" />
    <div class="flex flex-1 flex-col items-start p-5 sm:p-7">
      <component :is="`h${headingLevel}`" class="m-0 text-xl font-semibold tracking-tight wrap-anywhere sm:text-2xl">
        {{ category.name }}
      </component>
      <p v-if="category.description" class="mb-0 mt-2 text-sm leading-relaxed text-content-muted wrap-anywhere">{{ category.description }}</p>
      <div class="mt-auto pt-4">
        <SButton :href="category.href" variant="outline">Explore {{ category.name }}</SButton>
      </div>
    </div>
  </article>

  <div
    v-else
    class="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl bg-surface-muted text-content"
    :class="variant === 'image-background' && 'min-h-48 justify-end rounded-tl-4xl p-3 sm:min-h-60 sm:p-4'"
  >
    <img
      :src="category.imageSrc"
      :alt="category.imageAlt"
      loading="lazy"
      class="block w-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.025]"
      :class="variant === 'image-background' ? 'absolute inset-0 -z-10 h-full' : 'aspect-[4/3]'"
    />
    <div
      class="flex items-start gap-3 p-3"
      :class="variant === 'image-background' ? 'w-fit max-w-full self-start rounded-xl bg-surface-muted shadow-sm sm:px-4' : 'justify-between'"
    >
      <component :is="`h${headingLevel}`" class="m-0 font-semibold wrap-anywhere" :class="variant === 'image-background' ? 'text-base sm:text-lg' : 'text-sm sm:text-base'">
        <a
          :href="category.href"
          class="text-content no-underline after:absolute after:inset-0 after:rounded-[inherit] hover:text-primary-content focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-focus"
        >{{ category.name }}</a>
      </component>
      <span aria-hidden="true" class="shrink-0 text-primary-content">↗</span>
    </div>
  </div>
</template>
