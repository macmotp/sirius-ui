<script setup lang="ts">
import { SIncentives, type SIncentiveItem, type SIncentivesProps } from '@macmotp/sirius-ui-ecommerce'
import { STabs } from '@macmotp/sirius-ui-vue'

const items: SIncentiveItem[] = [
  { id: 'delivery', title: 'Flexible delivery', description: 'Choose standard or express shipping at checkout.', icon: 'truck' },
  { id: 'warranty', title: 'Gear warranty', description: 'Get help if you find a manufacturing defect.', icon: 'shieldCheck' },
  { id: 'exchanges', title: 'Size exchanges', description: 'Need a different fit? We’ll help you swap sizes.', icon: 'refreshCw' },
]

const examples: { value: string; label: string; incentives: SIncentivesProps }[] = [
  {
    value: 'with-image',
    label: 'With image',
    incentives: {
      variant: 'with-image',
      title: 'Support for every trip',
      description: 'From getting your gear before you leave to finding the right fit when it arrives, we’re here to help.',
      image: {
        src: `${import.meta.env.BASE_URL}images/promos/weekend-kit.webp`,
        alt: 'An olive daypack, a rolled rust shell and an enamel mug on a wooden table.',
        width: 619,
        height: 419,
      },
      items,
    },
  },
  {
    value: 'with-header',
    label: 'Simple with header',
    incentives: {
      variant: 'with-header',
      title: 'What comes with your order',
      description: 'Delivery options and help with your gear after it arrives.',
      items,
    },
  },
  {
    value: 'simple',
    label: 'Simple',
    incentives: {
      variant: 'simple',
      title: 'Acme Shop benefits',
      items: [
        { ...items[0], description: 'Standard or express shipping.' },
        { ...items[1], description: 'Help with manufacturing defects.' },
        { ...items[2], description: 'Swap sizes if the fit is off.' },
      ],
    },
  },
]
</script>

<template>
  <STabs :items="examples" label="Incentive layouts" variant="pills" size="sm">
    <template #panel="{ item }">
      <SIncentives v-bind="item.incentives" :heading-level="3" class="mt-5" />
    </template>
  </STabs>
</template>
