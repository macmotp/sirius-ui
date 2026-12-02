<script setup lang="ts">
import { computed, ref } from 'vue'
import { SStoreNavigation, type SStoreNavigationGroup, type SStoreNavigationLink, type SStoreNavigationSource } from '@macmotp/sirius-ui-ecommerce'
import { SBadge, SButton, SIcon, SPopover } from '@macmotp/sirius-ui-vue'
import { categoryFiltersHash, categoryHash, orderHistoryHash, productFeaturesHash, storefrontHash } from '../routes'
import { demoCategories } from './categoryPreviewExamples'
import DemoStoreAccount from './DemoStoreAccount.vue'
import DemoStoreSearch from './DemoStoreSearch.vue'
import { useDemoCart } from './useDemoCart'

const emit = defineEmits<{ openCart: [] }>()
const { currentHref, storefront = false } = defineProps<{ currentHref?: string; storefront?: boolean }>()
const { count } = useDemoCart()

const languages = [
  { code: 'en', label: 'English' },
  { code: 'it', label: 'Italiano' },
] as const
const language = ref<(typeof languages)[number]>(languages[0])
const labels = computed(() => language.value.code === 'it' ? {
  navigation: 'Menu del negozio',
  announcement: 'Scopri tutte le collezioni di Acme Shop',
  language: 'Lingua',
  account: 'Account',
  cart: 'Apri il carrello',
} : {
  navigation: storefront ? 'Store navigation' : 'Store navigation example',
  announcement: 'Explore all Acme Shop collections',
  language: 'Language',
  account: 'Account',
  cart: 'Open cart drawer',
})
const cartLabel = computed(() => {
  const formatted = new Intl.NumberFormat(language.value.code).format(count.value)
  if (language.value.code === 'it') return `${labels.value.cart}, ${formatted} ${count.value === 1 ? 'articolo' : 'articoli'}`
  return `${labels.value.cart}, ${formatted} ${count.value === 1 ? 'item' : 'items'}`
})
const copy = (english: string, italian: string) => language.value.code === 'it' ? italian : english

const brand = { label: 'Acme Shop', href: storefrontHash }
const links = computed(() => storefront ? [
  { label: copy('Shop all gear', 'Tutti i prodotti'), href: categoryHash },
  { label: copy('Order history', 'Cronologia ordini'), href: orderHistoryHash },
  { label: copy('Templates', 'Modelli'), href: '#templates' },
] : [
  { label: copy('Find gear', 'Trova attrezzatura'), href: categoryFiltersHash },
  { label: copy('Product features', 'Caratteristiche'), href: productFeaturesHash },
])
const categoryNames: Record<string, string> = {
  packs: 'Zaini e contenitori',
  layers: 'Abbigliamento da trekking',
  essentials: 'Accessori da trekking',
  campsite: 'Attrezzatura da campeggio',
}
function category(id: string) {
  const item = demoCategories.find(item => item.id === id)!
  return {
    label: copy(item.name, categoryNames[id]),
    href: item.href,
    image: { src: item.imageSrc, alt: '' },
  }
}

const groups = computed<SStoreNavigationGroup[]>(() => [
  {
    id: 'trail',
    label: copy('Trail gear', 'Trekking'),
    sections: [
      { id: 'wear-carry', label: copy('Wear & carry', 'Abbigliamento e zaini'), links: [category('packs'), category('layers')] },
      { id: 'trail-essentials', label: copy('On the trail', 'Sul sentiero'), links: [category('essentials'), links.value[0]] },
    ],
    featured: [category('packs'), category('layers')],
  },
  {
    id: 'camp',
    label: copy('Camp gear', 'Campeggio'),
    sections: [
      { id: 'camp-collections', label: copy('Camp essentials', 'Accessori da campeggio'), links: [category('campsite'), category('essentials')] },
      { id: 'prepare', label: copy('Get ready', 'Preparati'), links: [category('packs'), { label: copy('All collections', 'Tutte le collezioni'), href: '#category' }] },
    ],
    featured: [category('campsite'), category('essentials')],
  },
])

let pendingHref: string | undefined

function select(link: SStoreNavigationLink, event: MouseEvent, source: SStoreNavigationSource) {
  if (source !== 'drawer') return
  event.preventDefault()
  pendingHref = link.href
}

function navigateAfterClose() {
  if (!pendingHref) return
  window.location.hash = pendingHref
  pendingHref = undefined
}
</script>

<template>
  <SStoreNavigation :brand="brand" :groups="groups" :links="links" :current-href="currentHref" :navigation-label="labels.navigation" :lang="language.code" @select="select" @drawer-close="navigateAfterClose">
    <template v-if="!storefront" #announcement>
      <a href="#category" class="inline-flex items-center gap-2 rounded-sm text-primary-content no-underline hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
        {{ labels.announcement }}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-4 shrink-0"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
      </a>
    </template>
    <template #logo>
      <span class="size-8 place-items-center rounded-xl bg-primary-soft text-primary-content sm:size-9" :class="storefront ? 'hidden sm:grid' : 'grid'">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="size-5"><path d="m2.5 18 7-11 4.1 6.5 2.7-4.2 5.2 8.7H2.5Z" /><path d="m7.5 10.2 2 1.5 2-1.5" /></svg>
      </span>
    </template>
    <template #actions>
      <DemoStoreSearch :italian="language.code === 'it'" />
      <SPopover :title="labels.language" :lang="language.code" align="end" class="w-52 p-4">
        <template #trigger="{ trigger }">
          <SButton v-bind="trigger" variant="ghost" size="sm" icon-only :aria-label="`${labels.language}: ${language.label}`">
            <span aria-hidden="true" class="text-xs font-semibold uppercase">{{ language.code }}</span>
          </SButton>
        </template>
        <template #default="{ close }">
          <div class="grid gap-1">
            <SButton
              v-for="option in languages"
              :key="option.code"
              :lang="option.code"
              :variant="option.code === language.code ? 'soft' : 'ghost'"
              :aria-pressed="option.code === language.code"
              size="sm"
              class="justify-start"
              @click="language = option; close()"
            >
              {{ option.label }}
              <template v-if="option.code === language.code" #trailing><SIcon name="check" /></template>
            </SButton>
          </div>
        </template>
      </SPopover>
      <DemoStoreAccount :label="labels.account" />
      <SButton variant="ghost" size="sm" icon-only class="relative" aria-haspopup="dialog" :aria-label="cartLabel" @click="emit('openCart')">
        <SIcon name="shoppingBag" />
        <SBadge variant="solid" size="xs" class="pointer-events-none absolute -top-0.5 -left-0.5 tabular-nums ring-2 ring-canvas" aria-hidden="true">{{ count }}</SBadge>
      </SButton>
    </template>
  </SStoreNavigation>
</template>
