<script setup lang="ts">
defineProps<{ rating: number }>()
</script>

<template>
  <span aria-hidden="true" class="inline-flex gap-0.5 text-base leading-none">
    <span v-for="star in 5" :key="star" class="relative text-line-strong">
      ★<span class="absolute inset-y-0 start-0 overflow-hidden text-warning-content" :style="{ width: `${Math.max(0, Math.min(1, rating - star + 1)) * 100}%` }">★</span>
    </span>
  </span>
</template>
