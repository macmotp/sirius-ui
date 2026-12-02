<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { SButton, SDialog, SInput } from '@macmotp/sirius-ui-vue'
import { filterCatalog } from './categoryFilterCatalog'

const { italian = false } = defineProps<{ italian?: boolean }>()

const products = filterCatalog([], 'featured')
const open = shallowRef(false)
const query = shallowRef('')
let pendingHref: string | undefined

const labels = computed(() => italian ? {
  search: 'Cerca prodotti',
  placeholder: 'Nome o descrizione',
  empty: 'Nessun prodotto trovato.',
  results: 'Risultati della ricerca',
} : {
  search: 'Search products',
  placeholder: 'Product name or description',
  empty: 'No matching products.',
  results: 'Search results',
})

const results = computed(() => {
  const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return products.filter(product => {
    const text = [product.name, product.subtitle, product.description].join(' ').toLowerCase()
    return terms.every(term => text.includes(term))
  })
})

function select(event: MouseEvent, href: string | undefined) {
  if (!href || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  pendingHref = href
  open.value = false
}

function onClose() {
  query.value = ''
  if (pendingHref) window.location.hash = pendingHref
  pendingHref = undefined
}
</script>

<template>
  <SButton variant="ghost" size="sm" icon-only :aria-label="labels.search" aria-haspopup="dialog" @click="open = true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  </SButton>

  <SDialog v-model:open="open" :title="labels.search" :lang="italian ? 'it' : 'en'" @close="onClose">
    <SInput
      v-model="query"
      type="search"
      autocomplete="off"
      autofocus
      :aria-label="labels.search"
      :placeholder="labels.placeholder"
      class="w-full"
    />
    <p role="status" class="sr-only">{{ labels.results }}: {{ results.length }}</p>
    <ul v-if="results.length" role="list" :aria-label="labels.results" class="m-0 mt-4 max-h-[45dvh] list-none divide-y divide-line overflow-y-auto p-0">
      <li v-for="product in results" :key="product.id">
        <a
          :href="product.href"
          class="flex min-w-0 items-center gap-3 rounded-xl px-2 py-2 text-content no-underline hover:bg-surface-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus"
          @click="select($event, product.href)"
        >
          <img :src="product.imageSrc" alt="" class="size-10 shrink-0 rounded-lg bg-surface-muted object-cover" loading="lazy" />
          <span class="min-w-0 flex-1 font-semibold wrap-anywhere">{{ product.name }}</span>
          <span class="shrink-0 tabular-nums text-content-muted">{{ product.price }}</span>
        </a>
      </li>
    </ul>
    <p v-else class="m-0 mt-4 text-content-muted">{{ labels.empty }}</p>
  </SDialog>
</template>
