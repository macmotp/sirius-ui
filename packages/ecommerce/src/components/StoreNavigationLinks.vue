<script setup lang="ts">
import type { SStoreNavigationLink } from '../storeNavigation.types'

defineProps<{ links: readonly SStoreNavigationLink[]; currentHref?: string; vertical?: boolean }>()
const emit = defineEmits<{ select: [link: SStoreNavigationLink, event: MouseEvent] }>()
</script>

<template>
  <ul v-if="links.length" role="list" class="m-0 flex list-none gap-1 p-0" :class="vertical ? 'flex-col' : 'flex-wrap'">
    <li v-for="link in links" :key="link.href" class="min-w-0">
      <a
        :href="link.href"
        :aria-current="link.href === currentHref ? 'page' : undefined"
        class="block rounded-control px-3 py-2 text-sm font-medium text-content no-underline wrap-anywhere hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus aria-[current=page]:bg-primary-soft aria-[current=page]:text-primary-content"
        @click="emit('select', link, $event)"
      >{{ link.label }}</a>
    </li>
  </ul>
</template>
