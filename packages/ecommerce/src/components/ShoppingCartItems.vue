<script setup lang="ts">
import { nextTick, useId, useTemplateRef } from 'vue'
import { SBadge, SButton, SSelect } from '@macmotp/sirius-ui-vue'
import type { SShoppingCartEmits, SShoppingCartItem } from '../shoppingCart.types'

const props = defineProps<{
  items: readonly SShoppingCartItem[]
  headingLevel: number
  compact?: boolean
}>()
const emit = defineEmits<Pick<SShoppingCartEmits, 'quantityChange' | 'remove'>>()
const headingId = useId()
const heading = useTemplateRef<HTMLElement>('heading')
const list = useTemplateRef<HTMLUListElement>('list')

function quantityOptions(item: SShoppingCartItem) {
  const options = item.quantityOptions ?? []
  const quantities = options.includes(item.quantity) ? options : [item.quantity, ...options]
  return quantities.map(quantity => ({ value: String(quantity), label: String(quantity) }))
}

async function remove(item: SShoppingCartItem, index: number, event: MouseEvent) {
  const button = event.currentTarget as HTMLButtonElement
  const hadFocus = button === button.ownerDocument.activeElement
  emit('remove', item.id)
  await nextTick()

  if (!hadFocus || props.items.some(entry => entry.id === item.id)) return
  if (button.ownerDocument.activeElement !== button.ownerDocument.body) return

  const remaining = list.value?.querySelectorAll<HTMLButtonElement>('[data-cart-remove]')
  const next = remaining?.[index] ?? remaining?.[remaining.length - 1] ?? heading.value
  next?.focus()
}
</script>

<template>
  <section :aria-labelledby="headingId" class="min-w-0">
    <component :is="`h${headingLevel}`" :id="headingId" ref="heading" tabindex="-1" class="m-0 mb-3 text-lg font-semibold">
      {{ compact ? 'Items' : 'Items in your cart' }}
    </component>
    <ul v-if="items.length" ref="list" role="list" class="m-0 grid list-none gap-3 p-0">
      <li
        v-for="(item, index) in items"
        :key="item.id"
        class="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-2xl border border-solid border-line bg-surface px-3 py-4"
        :class="{ 'sm:gap-5 sm:p-5': !compact }"
      >
        <img
          :src="item.imageSrc"
          :alt="item.imageAlt"
          loading="lazy"
          class="block size-16 rounded-xl bg-surface-muted object-cover"
          :class="compact ? 'sm:size-20' : 'sm:size-24'"
        />
        <div class="min-w-0">
          <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <component :is="`h${headingLevel + 1}`" class="m-0 text-base font-semibold wrap-anywhere">
              <a v-if="item.href" :href="item.href" class="text-content underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">{{ item.name }}</a>
              <template v-else>{{ item.name }}</template>
            </component>
            <span class="font-semibold tabular-nums wrap-anywhere">{{ item.lineTotal }}</span>
          </div>
          <p v-if="item.details" class="m-0 mt-1 text-sm text-content-muted wrap-anywhere">{{ item.details }}</p>
          <p class="m-0 mt-1 text-sm text-content-muted wrap-anywhere">{{ item.unitPrice }} each</p>
          <div class="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2">
            <label v-if="item.quantityOptions?.length" class="flex items-center gap-2 text-sm text-content-muted">
              <span>Qty</span>
              <SSelect
                :model-value="String(item.quantity)"
                :options="quantityOptions(item)"
                :aria-label="['Quantity for', item.name, item.details].filter(Boolean).join(' ')"
                class="max-w-20"
                size="sm"
                @update:model-value="emit('quantityChange', item.id, Number($event))"
              />
            </label>
            <span v-else class="text-sm text-content-muted">Qty {{ item.quantity }}</span>
            <SButton
              data-cart-remove
              type="button"
              variant="ghost"
              size="sm"
              :aria-label="['Remove', item.name, item.details].filter(Boolean).join(' ')"
              @click="remove(item, index, $event)"
            >Remove</SButton>
            <SBadge v-if="item.availability" variant="soft" size="sm" :color="item.availability.color">{{ item.availability.label }}</SBadge>
          </div>
        </div>
      </li>
    </ul>
    <p v-else class="m-0 rounded-2xl bg-surface-muted px-4 py-5 text-sm text-content-muted">Your cart is empty.</p>
  </section>
</template>
