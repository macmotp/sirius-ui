<script setup lang="ts">
import { computed, onMounted, onUnmounted, shallowRef, useId, useTemplateRef, watch } from 'vue'
import { SButton, SDrawer, SIcon, STabs } from '@macmotp/sirius-ui-vue'
import StoreNavigationGroup from './StoreNavigationGroup.vue'
import StoreNavigationLinks from './StoreNavigationLinks.vue'
import type { SStoreNavigationLink, SStoreNavigationProps, SStoreNavigationSource } from '../storeNavigation.types'

const props = withDefaults(defineProps<SStoreNavigationProps>(), {
  groups: () => [],
  links: () => [],
  navigationLabel: 'Store navigation',
})
const emit = defineEmits<{
  select: [link: SStoreNavigationLink, event: MouseEvent, source: SStoreNavigationSource]
  drawerClose: []
}>()
defineSlots<{ announcement?(): unknown; logo?(): unknown; actions?(): unknown }>()

const drawerId = useId()
const header = useTemplateRef<HTMLElement>('header')
const drawerOpen = shallowRef(false)
const activeGroup = shallowRef('')
const tabs = computed(() => props.groups.map(group => ({ value: group.id, label: group.label, group })))
let breakpoint: MediaQueryList | undefined

function dismissOnOutsideClick(event: MouseEvent) {
  if (!activeGroup.value || !(event.target instanceof Element)) return
  const group = event.target.closest<HTMLElement>('[data-store-navigation-group]')
  if (!group || !header.value?.contains(group)) activeGroup.value = ''
}

function onGroupKeydown(id: string, event: KeyboardEvent) {
  if (activeGroup.value !== id || event.defaultPrevented) return
  const group = event.currentTarget as HTMLElement
  if (event.key === 'Tab') {
    requestAnimationFrame(() => {
      if (activeGroup.value === id && !group.contains(group.ownerDocument.activeElement)) activeGroup.value = ''
    })
    return
  }
  if (event.key !== 'Escape') return
  event.preventDefault()
  event.stopPropagation()
  group.querySelector('button')?.focus()
  activeGroup.value = ''
}

function select(link: SStoreNavigationLink, event: MouseEvent, source: SStoreNavigationSource) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  emit('select', link, event, source)
  if (source === 'drawer') drawerOpen.value = false
  else activeGroup.value = ''
}

function onBreakpoint(event: MediaQueryListEvent) {
  if (event.matches) drawerOpen.value = false
  else activeGroup.value = ''
}

watch(() => props.currentHref, () => {
  drawerOpen.value = false
  activeGroup.value = ''
})
onMounted(() => {
  if (typeof window === 'undefined') return
  document.addEventListener('click', dismissOnOutsideClick)
  if (!window.matchMedia) return
  breakpoint = window.matchMedia('(min-width: 64rem)')
  breakpoint.addEventListener('change', onBreakpoint)
})
onUnmounted(() => {
  breakpoint?.removeEventListener('change', onBreakpoint)
  if (typeof document !== 'undefined') document.removeEventListener('click', dismissOnOutsideClick)
})
</script>

<template>
  <header ref="header" class="relative rounded-2xl border border-solid border-line bg-canvas font-sans text-content">
    <div v-if="$slots.announcement" class="rounded-t-2xl bg-primary-soft px-4 py-2 text-center text-sm font-medium text-primary-content">
      <slot name="announcement" />
    </div>

    <div class="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 px-3 py-3 sm:gap-x-6 sm:px-6">
      <div class="flex min-w-0 items-center gap-1 sm:gap-3">
        <SButton
          v-if="groups.length || links.length"
          variant="ghost"
          size="sm"
          class="size-9 p-0 lg:hidden"
          :aria-label="`Open ${navigationLabel}`"
          aria-haspopup="dialog"
          :aria-controls="drawerId"
          :aria-expanded="drawerOpen"
          @click="drawerOpen = true"
        ><SIcon name="menu" class="size-5" /></SButton>
        <a
          :href="brand.href"
          :aria-current="brand.href === currentHref ? 'page' : undefined"
          class="inline-flex min-w-0 items-center gap-2 rounded-md text-base font-semibold tracking-tight text-content no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:text-lg"
          @click="select(brand, $event, 'desktop')"
        >
          <span v-if="$slots.logo" aria-hidden="true" class="inline-flex shrink-0 items-center"><slot name="logo" /></span>
          <span class="wrap-anywhere">{{ brand.label }}</span>
        </a>
      </div>

      <nav v-if="groups.length || links.length" :aria-label="navigationLabel" class="hidden min-w-0 flex-1 flex-wrap items-center gap-1 lg:flex">
        <div
          v-for="group in groups"
          :key="group.id"
          :data-store-navigation-group="group.id"
          @keydown="onGroupKeydown(group.id, $event)"
        >
          <SButton
            :variant="activeGroup === group.id ? 'soft' : 'ghost'"
            :aria-controls="`${drawerId}-${group.id}`"
            :aria-expanded="activeGroup === group.id"
            @click="activeGroup = activeGroup === group.id ? '' : group.id"
          >
            {{ group.label }}
            <template #trailing><SIcon name="chevronDown" :class="{ 'rotate-180': activeGroup === group.id }" /></template>
          </SButton>
          <div :id="`${drawerId}-${group.id}`" v-show="activeGroup === group.id" class="absolute inset-x-0 top-full z-20 -mx-px mt-1 rounded-2xl border border-solid border-line bg-canvas p-6 shadow-lg xl:p-8">
            <StoreNavigationGroup v-if="activeGroup === group.id" :group="group" :current-href="currentHref" @select="(link, event) => select(link, event, 'desktop')" />
          </div>
        </div>
        <StoreNavigationLinks :links="links" :current-href="currentHref" @select="(link, event) => select(link, event, 'desktop')" />
      </nav>

      <div v-if="$slots.actions" class="ml-auto flex min-w-0 items-center gap-1 sm:gap-2"><slot name="actions" /></div>
    </div>

    <SDrawer v-if="groups.length || links.length" :id="drawerId" v-model:open="drawerOpen" :title="navigationLabel" side="left" size="sm" @close="emit('drawerClose')">
      <nav :aria-label="navigationLabel" class="grid gap-4">
        <STabs v-if="tabs.length" :items="tabs" label="Collections" variant="pills" size="sm">
          <template #panel="{ item }">
            <StoreNavigationGroup class="mt-4" :group="item.group" :current-href="currentHref" stacked @select="(link, event) => select(link, event, 'drawer')" />
          </template>
        </STabs>
        <StoreNavigationLinks :links="links" :current-href="currentHref" vertical @select="(link, event) => select(link, event, 'drawer')" />
      </nav>
    </SDrawer>
  </header>
</template>
