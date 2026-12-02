<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, provide, shallowRef, useTemplateRef, watch } from 'vue'
import { SOrderDetails, SOrderHistory, SShoppingCart, SShoppingCartDrawer, type SOrderDetailsProps, type SOrderHistoryItem } from '@macmotp/sirius-ui-ecommerce'
import { SAlert, SButton, SIcon } from '@macmotp/sirius-ui-vue'
import { demoOrderDate, demoReceiptHref, orderHistoryEntry, sampleOrders } from './examples/demoOrder'
import { createDemoCart, demoCartKey, standardShippingCents } from './examples/useDemoCart'
import { catalogItem } from './examples/categoryFilterCatalog'
import { demoCategories } from './examples/categoryPreviewExamples'
import DemoStoreNavigation from './examples/DemoStoreNavigation.vue'
import DemoProduct from './pages/DemoProduct.vue'
import DemoStorefront from './pages/DemoStorefront.vue'
import DemoCategories from './pages/DemoCategories.vue'
import DemoCheckout from './pages/DemoCheckout.vue'
import DemoTemplates from './pages/DemoTemplates.vue'
import { cartHash, categoryHash, checkoutHash, orderDetailsHash, orderDetailsHref, orderHistoryHash, productHash, resolveProductId, resolveRoute, resolveSection, storefrontHash } from './routes'

const activeHash = shallowRef(window.location.hash)
const route = computed(() => resolveRoute(activeHash.value))
const isStorefront = computed(() => route.value.hash === storefrontHash)
const isCatalogPage = computed(() => route.value.hash === categoryHash || route.value.hash === productHash)
const product = computed(() => catalogItem(resolveProductId(activeHash.value)))
const category = computed(() => demoCategories.find(item => item.href === activeHash.value))
const pageTitle = computed(() => product.value?.product.name ?? category.value?.name ?? route.value.title)
const main = useTemplateRef<HTMLElement>('main')
const cart = createDemoCart()
provide(demoCartKey, cart)
const { items, count, pageSummary, drawerSummary, changeQuantity, remove, clear, estimateOrder, buyAgain } = cart
const orders = shallowRef(sampleOrders(items.value, estimateOrder(standardShippingCents)))
const order = computed(() => {
  const selected = activeHash.value === orderDetailsHash
    ? orders.value[0]
    : orders.value.find(entry => orderDetailsHref(entry.orderNumber) === activeHash.value)
  if (!selected) return undefined
  const { deliveredAt, ...details } = selected
  return details
})
const history = computed(() => orders.value.map(orderHistoryEntry))
const confirmedOrderHref = shallowRef<string>()
const reorderMessage = shallowRef('')
let nextOrderNumber = 1049
const cartOpen = shallowRef(false)
let focusAfterDrawerClose = false

function focusRoute(restoreFocus = true) {
  const sectionId = resolveSection(window.location.hash)
  const section = sectionId ? document.getElementById(sectionId) : null
  if (section) {
    section.focus()
  } else if (restoreFocus) {
    main.value?.focus()
    window.scrollTo(0, 0)
  }
}

async function navigate(restoreFocus = true) {
  activeHash.value = window.location.hash
  if (activeHash.value !== confirmedOrderHref.value) confirmedOrderHref.value = undefined
  if (route.value.hash !== orderHistoryHash) reorderMessage.value = ''
  if (cartOpen.value) {
    focusAfterDrawerClose = true
    cartOpen.value = false
  }
  await nextTick()
  if (!focusAfterDrawerClose) focusRoute(restoreFocus)
}

function onDrawerClose() {
  if (!focusAfterDrawerClose) return
  focusAfterDrawerClose = false
  focusRoute()
}

function goTo(hash: string) {
  if (window.location.hash === hash) void navigate()
  else window.location.hash = hash
}

function confirmOrder(details: Omit<SOrderDetailsProps, 'orderNumber' | 'placedAt'>) {
  if (!items.value.length) return
  const newOrder = {
    ...details,
    orderNumber: `AC-${nextOrderNumber++}`,
    placedAt: demoOrderDate(new Date()),
  }
  orders.value = [newOrder, ...orders.value]
  clear()
  confirmedOrderHref.value = orderDetailsHref(newOrder.orderNumber)
  goTo(confirmedOrderHref.value)
}

function reorderItem(orderNumber: string, itemId: SOrderHistoryItem['id']) {
  const item = orders.value.find(entry => entry.orderNumber === orderNumber)?.items.find(entry => entry.id === itemId)
  if (!item) return
  if (buyAgain(itemId)) {
    goTo(cartHash)
  } else {
    reorderMessage.value = `Couldn’t add another ${item.name}. Check the quantity in your cart.`
  }
}

function onDrawerClick(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const target = event.target
  const href = target instanceof Element ? target.closest('a')?.getAttribute('href') : null
  if (href && href === window.location.hash) {
    event.preventDefault()
    void navigate()
  }
}
const onHashChange = () => void navigate()

watch(pageTitle, title => {
  document.title = `${title} · Acme Shop`
}, { immediate: true })

onMounted(() => {
  window.addEventListener('hashchange', onHashChange)
  if (resolveSection(window.location.hash)) void navigate(false)
})
onUnmounted(() => window.removeEventListener('hashchange', onHashChange))
</script>

<template>
  <div class="store-shell min-h-dvh bg-canvas font-sans text-content">
    <a
      href="#ecommerce-content"
      class="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-30 focus:rounded-full focus:bg-content focus:px-4 focus:py-2 focus:text-canvas"
      @click.prevent="main?.focus()"
    >
      Skip to content
    </a>

    <div class="relative z-10">
      <DemoStoreNavigation
        storefront
        :current-href="activeHash || storefrontHash"
        class="store-header rounded-none! border-x-0! border-t-0!"
        @open-cart="cartOpen = true"
      />
    </div>

    <main
      id="ecommerce-content"
      ref="main"
      :aria-labelledby="product ? undefined : 'page-title'"
      :aria-label="product?.product.name"
      tabindex="-1"
      class="isolate min-w-0"
      :class="[!isStorefront && 'store-gutters py-7 sm:py-10', !isStorefront && !isCatalogPage && 'mx-auto max-w-7xl']"
    >
      <h1 v-if="!product" id="page-title" :class="isStorefront ? 'sr-only' : 'mb-4 text-3xl font-semibold tracking-tight'">{{ pageTitle }}</h1>
      <DemoStorefront v-if="isStorefront" />
      <DemoTemplates v-else-if="route.hash === '#templates'" @open-cart="cartOpen = true" />
      <template v-else-if="route.hash === categoryHash">
        <DemoCategories v-if="category || activeHash === categoryHash" :category="category" />
        <SAlert v-else color="warning" title="Collection unavailable">
          <SButton :href="categoryHash" variant="outline" size="sm">Shop all gear</SButton>
        </SAlert>
      </template>
      <template v-else-if="route.hash === productHash">
        <DemoProduct v-if="product" :key="product.product.id" :item="product" />
        <SAlert v-else color="warning" title="Product unavailable">
          <SButton :href="categoryHash" variant="outline" size="sm">Shop all gear</SButton>
        </SAlert>
      </template>
      <SShoppingCart
        v-else-if="route.hash === cartHash"
        :items="items"
        :summary="pageSummary"
        continue-href="#category"
        @quantity-change="changeQuantity"
        @remove="remove"
        @checkout="goTo(checkoutHash)"
      />
      <DemoCheckout v-else-if="route.hash === checkoutHash" @confirm="confirmOrder" />
      <template v-else-if="route.hash === orderDetailsHash">
        <SButton :href="orderHistoryHash" variant="ghost" size="sm" class="mb-4">
          <template #leading><SIcon name="chevronLeft" /></template>
          Back to order history
        </SButton>
        <SAlert v-if="activeHash === confirmedOrderHref" color="success" title="Thanks for your order!" class="mb-5">
          Your demo order has been placed. No payment was collected.
        </SAlert>
        <SOrderDetails v-if="order" v-bind="order">
          <template #actions>
            <SButton :href="demoReceiptHref(order)" :download="`${order.orderNumber}-receipt.txt`" variant="outline" size="sm">
              <template #leading><SIcon name="file" /></template>
              Download demo receipt
            </SButton>
          </template>
        </SOrderDetails>
        <SAlert v-else color="warning" title="Order unavailable">Choose an order from your order history.</SAlert>
      </template>
      <template v-else-if="route.hash === orderHistoryHash">
        <div class="max-w-5xl">
          <p class="mt-0 mb-5 text-sm text-content-muted">Track your orders, download receipts, and reorder the gear you’ve bought.</p>
          <SAlert v-if="reorderMessage" color="warning" class="mb-5">{{ reorderMessage }}</SAlert>
          <SOrderHistory :orders="history" @buy-again="reorderItem" />
        </div>
      </template>
    </main>

    <SShoppingCartDrawer
      v-model:open="cartOpen"
      :items="items"
      :summary="drawerSummary"
      @quantity-change="changeQuantity"
      @remove="remove"
      @checkout="goTo(checkoutHash)"
      @close="onDrawerClose"
      @click="onDrawerClick"
    >
      <template #actions>
        <SButton :href="cartHash" variant="outline" full-width class="mt-2">View full cart</SButton>
      </template>
    </SShoppingCartDrawer>
  </div>
</template>
