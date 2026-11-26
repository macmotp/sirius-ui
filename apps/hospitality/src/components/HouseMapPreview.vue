<script setup lang="ts">
import { useId } from 'vue'
const patternId = useId()
</script>

<template>
  <figure class="m-0 bg-primary-soft">
    <div role="img" aria-label="Illustrative map placeholder showing an imagined coast and Acme House. Not for navigation." class="relative aspect-[5/4] min-h-64 overflow-hidden text-primary-content">
      <svg viewBox="0 0 600 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" class="absolute inset-0 h-full w-full"><defs><pattern :id="patternId" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="currentColor" stroke-opacity=".08" /></pattern></defs><rect width="600" height="480" :fill="`url(#${patternId})`" /><path d="M0 0H270C320 90 195 135 240 220S370 330 270 480H0Z" fill="currentColor" opacity=".12" /><path d="M0 0H270C320 90 195 135 240 220S370 330 270 480" fill="none" stroke="currentColor" stroke-width="2" stroke-opacity=".35" /><path d="M315 0C365 95 300 145 355 220S470 360 390 480M315 190 600 150M375 300 600 370" fill="none" stroke="currentColor" stroke-width="8" stroke-opacity=".1" /><path d="M315 0C365 95 300 145 355 220S470 360 390 480M315 190 600 150M375 300 600 370" fill="none" stroke="currentColor" stroke-width="2" stroke-opacity=".25" /><circle cx="410" cy="240" r="40" fill="currentColor" opacity=".12" /><circle cx="410" cy="240" r="11" fill="currentColor" /><circle cx="410" cy="240" r="5" fill="var(--sirius-canvas)" /></svg>
      <span aria-hidden="true" class="absolute start-[13%] top-[48%] text-sm font-medium tracking-widest uppercase opacity-60">The coast</span><span aria-hidden="true" class="absolute start-[58%] top-[58%] rounded-full bg-canvas px-4 py-2 text-sm font-semibold text-content shadow-sm">acme house.</span><span aria-hidden="true" class="absolute end-5 top-5 grid size-9 place-items-center rounded-full bg-canvas text-xs font-semibold text-content">N ↑</span>
    </div>
    <figcaption class="px-5 py-4 text-xs leading-6 text-primary-content">Illustrative map · No real address or navigation pin is supplied in this preview.</figcaption>
  </figure>
</template>
