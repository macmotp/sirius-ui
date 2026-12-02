<script setup lang="ts">
defineProps<{ name: 'magnifier' | 'zoomIn' | 'zoomOut' | 'heart' | 'help' | 'facebook' | 'instagram' }>()
</script>

<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path v-if="name === 'facebook'" fill="currentColor" stroke="none" d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.6 1.6-1.6H17V3.8c-.5-.1-1.4-.2-2.4-.2-2.4 0-4 1.5-4 4.2V10H8v3h2.6v8z" />
    <template v-else-if="name === 'instagram'">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </template>
    <path v-else-if="name === 'heart'" fill="inherit" d="M20.8 8.7c0 4.4-8.8 9.5-8.8 9.5S3.2 13.1 3.2 8.7a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z" />
    <template v-else-if="name === 'help'">
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 0 1 5 .2c0 1.5-2.5 2-2.5 3.6M12 16.5h.01" />
    </template>
    <template v-else>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 4 4" />
      <path v-if="name !== 'magnifier'" d="M8 10.5h5" />
      <path v-if="name === 'zoomIn'" d="M10.5 8v5" />
    </template>
  </svg>
</template>
