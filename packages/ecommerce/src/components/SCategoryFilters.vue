<script setup lang="ts">
import { computed, nextTick, shallowRef, useId, useTemplateRef, watch } from 'vue'
import { SButton, SCard, SDrawer, SIcon } from '@macmotp/sirius-ui-vue'
import CategoryFilterForm from './CategoryFilterForm.vue'
import type { SCategoryFiltersProps } from '../categoryFilters.types'

const props = withDefaults(defineProps<SCategoryFiltersProps>(), { title: 'Filters', headingLevel: 2 })
const model = defineModel<readonly string[]>({ default: () => [] })
defineSlots<{ default?(): unknown; toolbar?(): unknown }>()

const titleId = useId()
const draft = shallowRef(model.value)
const drawerOpen = shallowRef(false)
const appliedFilters = useTemplateRef<HTMLUListElement>('appliedFilters')
const results = useTemplateRef<HTMLElement>('results')
const selected = computed(() => props.groups.flatMap(group => group.options.filter(option => model.value.includes(option.value))))

watch(model, value => { draft.value = value })
watch(drawerOpen, () => { draft.value = model.value })

function apply() {
  model.value = draft.value
  drawerOpen.value = false
}

async function clear(value?: string) {
  const index = selected.value.findIndex(option => option.value === value)
  model.value = value === undefined ? [] : model.value.filter(option => option !== value)
  await nextTick()

  const buttons = appliedFilters.value?.querySelectorAll<HTMLButtonElement>('[data-remove-filter]')
  const next = buttons?.[index] ?? buttons?.[index - 1] ?? results.value
  next?.focus()
}
</script>

<template>
  <div class="grid min-w-0 gap-5 font-sans text-content" :class="{ 'lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[16rem_minmax(0,1fr)]': groups.length }">
    <aside v-if="groups.length" class="hidden min-w-0 lg:block" :aria-labelledby="titleId">
      <SCard bento="top-left">
        <component :is="`h${headingLevel}`" :id="titleId" class="m-0 mb-5 text-base font-semibold wrap-anywhere">{{ title }}</component>
        <CategoryFilterForm v-model="draft" :groups="groups" @apply="apply" />
      </SCard>
    </aside>

    <div class="min-w-0">
      <div v-if="$slots.toolbar || groups.length" class="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-solid border-line pb-4" :class="{ 'lg:hidden': !$slots.toolbar }">
        <SButton v-if="groups.length" variant="outline" class="lg:hidden" aria-haspopup="dialog" @click="drawerOpen = true">
          {{ title }}{{ selected.length ? ` (${selected.length})` : '' }}
        </SButton>
        <slot name="toolbar" />
      </div>
      <ul v-if="selected.length" ref="appliedFilters" role="list" aria-label="Applied filters" class="m-0 mb-5 flex list-none flex-wrap gap-2 p-0">
        <li v-for="option in selected" :key="option.value" class="min-w-0 max-w-full">
          <span class="inline-flex max-w-full items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-sm text-primary-content">
            <span class="min-w-0 wrap-anywhere">{{ option.label }}</span>
            <button
              data-remove-filter
              type="button"
              class="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-current hover:bg-primary/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              :aria-label="`Remove filter: ${option.label}`"
              @click="clear(option.value)"
            ><SIcon name="close" class="size-3.5" /></button>
          </span>
        </li>
        <li><SButton variant="ghost" size="sm" @click="clear()">Clear all</SButton></li>
      </ul>
      <div ref="results" role="region" aria-label="Filter results" tabindex="-1">
        <slot />
      </div>
    </div>

    <SDrawer v-if="groups.length" v-model:open="drawerOpen" :title="title" side="right">
      <CategoryFilterForm v-model="draft" :groups="groups" @apply="apply" />
    </SDrawer>
  </div>
</template>
