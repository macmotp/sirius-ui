<script setup lang="ts">
import { SCategoryPreview, SIncentives, SProductFeatures, SProductList, SPromoSection } from '@macmotp/sirius-ui-ecommerce'
import { categoryHash, categoryHref } from '../routes'
import { demoCategories } from '../examples/categoryPreviewExamples'
import { filterCatalog } from '../examples/categoryFilterCatalog'
import { daypackFeatureCards } from '../examples/productFeatureExamples'

const photos = `${import.meta.env.BASE_URL}images/promos`
const heroImage = {
  src: `${photos}/weekend-kit.webp`,
  alt: 'An olive daypack, a rolled shell and a camp mug on a wooden table.',
}
const campImage = { src: `${photos}/lakeside-camp.webp`, alt: '' }
const featuredIds = ['daypack', 'bottle', 'lantern', 'shell']
const featured = filterCatalog([], 'featured').filter(product => featuredIds.includes(String(product.id)))
const benefits = [
  { id: 'delivery', title: 'Flexible delivery', description: 'Standard or express delivery at checkout.', icon: 'truck' },
  { id: 'warranty', title: 'Gear warranty', description: 'Help with manufacturing defects.', icon: 'shieldCheck' },
  { id: 'changes', title: 'Size exchanges', description: 'Swap sizes if the fit is off.', icon: 'refreshCw' },
]
</script>

<template>
  <div class="grid min-w-0">
    <SPromoSection
      variant="split"
      title="Gear for the way out"
      description="Pack a layer, fill a bottle, and head out. Shop trail gear for a quick walk or a weekend away."
      :image="heroImage"
      :action="{ label: 'Shop all gear', href: categoryHash }"
      class="rounded-none! border-0! [&>div>div]:px-(--store-gutter)! lg:[&>div]:min-h-[clamp(24rem,54svh,40rem)]"
    />
    <div class="store-gutters grid min-w-0 gap-9 py-9 sm:gap-14 sm:py-14">
      <SCategoryPreview class="store-card-grid" variant="inline" title="Shop by collection" :categories="demoCategories" />
      <SProductList class="store-card-grid" title="Weekend essentials" :products="featured" :collection="{ label: 'Shop all gear', href: categoryHash }" />
      <SProductFeatures
        variant="intro"
        title="Inside the Trailhead Daypack"
        :features="daypackFeatureCards"
        class="lg:[&>ul]:grid-cols-3"
      />
      <SPromoSection
        variant="banner"
        title="Stay out after sunset"
        description="Find lanterns, dry storage, and a place to sit when the trail ends at camp."
        :image="campImage"
        :action="{ label: 'Shop camp gear', href: categoryHref('campsite') }"
      />
      <SIncentives variant="with-header" title="What comes with your order" :items="benefits" />
    </div>
  </div>
</template>
