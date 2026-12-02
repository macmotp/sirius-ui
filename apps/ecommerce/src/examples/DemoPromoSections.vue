<script setup lang="ts">
import { SPromoSection, type SPromoSectionProps } from '@macmotp/sirius-ui-ecommerce'
import { STabs } from '@macmotp/sirius-ui-vue'

const images = `${import.meta.env.BASE_URL}images/promos`
const campsite = '#category/campsite'
const packs = '#category/packs'
const layers = '#category/layers'

const examples: { value: string; label: string; promo: SPromoSectionProps }[] = [
  {
    value: 'fade',
    label: 'Fading image and testimonials',
    promo: {
      variant: 'fade',
      title: 'One more weekend outside',
      description: 'Take 25% off selected trail gear in our end-of-season sale.',
      action: { label: 'Shop the trail sale', href: '#category' },
      image: { src: `${images}/golden-ridge.webp`, alt: '' },
      testimonialsLabel: 'Sample testimonials',
      testimonials: [
        { id: 'maya', quote: 'The daypack held my rain shell, lunch and camera. I could reach everything without unpacking at every stop.', attribution: 'Maya, day hiker' },
        { id: 'jules', quote: 'I clipped the lantern inside our tent and kept it on the warm setting all evening.', attribution: 'Jules, weekend camper' },
        { id: 'sam', quote: 'The shell packs down small enough to stay in my bag, even when the sky looks clear.', attribution: 'Sam, trail walker' },
      ],
    },
  },
  {
    value: 'banner',
    label: 'Full-width image',
    promo: {
      variant: 'banner',
      title: 'Stay out after sunset',
      description: 'Settle in for the evening with camp lighting, insulated drinkware and a dry place for spare layers.',
      action: { label: 'Shop camp gear', href: campsite },
      image: { src: `${images}/lakeside-camp.webp`, alt: '' },
    },
  },
  {
    value: 'overlap',
    label: 'Overlapping collections',
    promo: {
      variant: 'overlap',
      title: 'The weekend starts here',
      description: 'Pack for a morning on the trail or a night under the pines.',
      action: { label: 'Explore the collections', href: '#category' },
      image: { src: `${images}/golden-ridge.webp`, alt: '' },
      collections: [
        { id: 'packs', label: 'Packs & storage', description: 'Daypacks, pouches and dry sacks', href: packs, image: { src: `${images}/trail-packs.webp`, alt: '' } },
        { id: 'layers', label: 'Trail layers', description: 'Lightweight shells and overshirts', href: layers, image: { src: `${images}/trail-shell.webp`, alt: '' } },
        { id: 'campsite', label: 'At the campsite', description: 'Lighting, seating and camp essentials', href: campsite, image: { src: `${images}/lantern-at-camp.webp`, alt: '' } },
      ],
    },
  },
  {
    value: 'split',
    label: 'Offers and split image',
    promo: {
      variant: 'split',
      title: 'Pack for a quick getaway',
      description: 'Build a kit you can grab on Friday and live out of until Sunday.',
      action: { label: 'Shop packs & storage', href: packs },
      image: { src: `${images}/weekend-kit.webp`, alt: 'An olive daypack, a rolled rust shell and an enamel mug on a wooden table.' },
      offers: [
        { id: 'sale', label: 'Trail sale', description: '25% off selected gear', href: '#category' },
        { id: 'layers', label: 'Trail layers', description: 'Shop shells and overshirts', href: layers },
        { id: 'camp', label: 'Camp essentials', description: 'Explore lighting and drinkware', href: campsite },
      ],
      offersLabel: 'Shop offers and collections',
    },
  },
]
</script>

<template>
  <STabs :items="examples" label="Promo section layouts" variant="pills" size="sm">
    <template #panel="{ item }">
      <SPromoSection v-bind="item.promo" :heading-level="3" class="mt-5" />
    </template>
  </STabs>
</template>
