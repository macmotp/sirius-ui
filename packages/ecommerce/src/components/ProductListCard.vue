<script setup lang="ts">
import { SBadge, SCard } from '@macmotp/sirius-ui-vue'
import type { SProductListItem, SProductListVariant } from '../productList.types'

defineProps<{
  product: SProductListItem
  variant: SProductListVariant
  headingLevel: number
}>()
defineSlots<{ actions?(): unknown }>()

const imageShapes = {
  inline: 'aspect-square',
  tall: 'aspect-[2/3]',
  compact: 'aspect-square',
  detailed: 'aspect-[4/3] object-[50%_45%]',
}

const cardStyles = {
  inline: '',
  tall: '',
  compact: 'flex items-center gap-3 rounded-2xl border border-solid border-line bg-surface p-2',
  detailed: 'overflow-hidden [&>div]:flex [&>div]:h-full [&>div]:flex-col [&>div]:p-0',
}

const mediaStyles = {
  inline: 'rounded-2xl',
  tall: 'rounded-t-4xl rounded-b-2xl',
  compact: 'w-18 shrink-0 rounded-xl',
  detailed: 'rounded-t-2xl',
}

const detailsStyles = {
  inline: 'space-y-1 pt-3',
  tall: 'space-y-1 border-b border-solid border-line py-3',
  compact: 'min-w-0 flex-1 space-y-1',
  detailed: 'flex flex-1 flex-col gap-3 p-4 sm:p-5',
}
</script>

<template>
  <component :is="variant === 'detailed' ? SCard : 'div'" class="group relative h-full" :class="cardStyles[variant]">
    <div class="overflow-hidden bg-surface-muted" :class="mediaStyles[variant]">
      <img
        :src="product.imageSrc"
        :alt="product.imageAlt"
        loading="lazy"
        class="block w-full object-cover"
        :class="[imageShapes[variant], product.href && 'motion-safe:transition-transform motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-within:scale-[1.035]']"
      />
    </div>

    <div class="min-w-0" :class="detailsStyles[variant]">
      <div :class="{ 'flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1': variant === 'inline' || variant === 'tall' }">
        <component :is="`h${headingLevel}`" class="m-0 font-semibold wrap-anywhere" :class="variant === 'tall' ? 'text-base' : 'text-sm'">
          <a
            v-if="product.href"
            :href="product.href"
            class="text-content no-underline after:absolute after:inset-0 after:z-10 after:rounded-2xl hover:text-primary-content focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-focus"
          >{{ product.name }}</a>
          <template v-else>{{ product.name }}</template>
        </component>
        <p v-if="variant === 'inline' || variant === 'tall'" class="m-0 text-sm font-semibold tabular-nums">{{ product.price }}</p>
      </div>
      <p v-if="product.subtitle" class="m-0 text-xs leading-5 text-content-muted wrap-anywhere">{{ product.subtitle }}</p>
      <p v-if="variant === 'compact'" class="m-0 text-sm font-semibold tabular-nums">{{ product.price }}</p>
      <template v-if="variant === 'detailed'">
        <p v-if="product.description" class="m-0 text-sm leading-6 text-content-muted wrap-anywhere">{{ product.description }}</p>
        <div class="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-solid border-line pt-3">
          <p class="m-0 text-base font-semibold tabular-nums">{{ product.price }}</p>
          <SBadge v-if="product.options" variant="outline">{{ product.options }}</SBadge>
        </div>
      </template>
      <div v-if="$slots.actions" class="relative z-20 empty:hidden"><slot name="actions" /></div>
    </div>
  </component>
</template>
