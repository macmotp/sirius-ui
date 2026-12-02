<script setup lang="ts">
import { useId } from 'vue'
import { SIcon } from '@macmotp/sirius-ui-vue'
import type { SIncentivesProps } from '../incentives.types'

const { variant = 'simple', title = 'Shopping benefits', headingLevel = 2 } = defineProps<SIncentivesProps>()
const headingId = useId()

const sectionClasses = {
  'with-image': 'gap-5 rounded-2xl rounded-tr-4xl border border-solid border-line bg-surface p-4 sm:p-6',
  'with-header': 'gap-5 sm:gap-6',
  simple: '',
}
const listClasses = {
  'with-image': 'gap-3',
  'with-header': 'gap-3',
  simple: 'gap-x-5 gap-y-4 rounded-2xl border border-solid border-line bg-surface px-4 py-4 sm:px-5',
}
const itemClasses = {
  'with-image': 'rounded-2xl bg-surface-muted p-4',
  'with-header': 'rounded-2xl border border-solid border-line bg-surface p-4 sm:p-5',
  simple: '',
}
</script>

<template>
  <section v-if="items.length" :aria-labelledby="headingId" class="grid min-w-0 font-sans text-content" :class="sectionClasses[variant]">
    <component :is="`h${headingLevel}`" v-if="variant === 'simple'" :id="headingId" class="sr-only">{{ title }}</component>
    <div
      v-else
      class="grid min-w-0 items-center gap-5"
      :class="{ 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8': variant === 'with-image' && image }"
    >
      <div class="min-w-0" :class="variant === 'with-image' ? 'px-1 py-2 sm:px-4' : 'max-w-2xl'">
        <component :is="`h${headingLevel}`" :id="headingId" class="m-0 text-2xl font-semibold tracking-tight text-balance wrap-anywhere sm:text-3xl">
          {{ title }}
        </component>
        <p v-if="description" class="m-0 mt-3 max-w-prose text-sm leading-relaxed text-content-muted wrap-anywhere sm:text-base">{{ description }}</p>
      </div>
      <img
        v-if="variant === 'with-image' && image"
        :src="image.src"
        :alt="image.alt"
        :width="image.width"
        :height="image.height"
        loading="lazy"
        class="block aspect-[16/9] h-auto w-full rounded-2xl rounded-tr-4xl bg-surface-muted object-cover"
      />
    </div>

    <ul role="list" class="m-0 grid min-w-0 list-none grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] p-0" :class="listClasses[variant]">
      <li v-for="item in items" :key="item.id" class="flex min-w-0 items-start gap-3" :class="itemClasses[variant]">
        <span class="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-content">
          <SIcon :name="item.icon" class="size-5" />
        </span>
        <div class="min-w-0 self-center">
          <component :is="`h${headingLevel + 1}`" class="m-0 text-sm font-semibold wrap-anywhere">{{ item.title }}</component>
          <p v-if="item.description" class="m-0 mt-1 text-sm leading-relaxed text-content-muted wrap-anywhere">{{ item.description }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>
