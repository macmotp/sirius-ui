<script setup lang="ts">
import { computed, nextTick, shallowRef, useId, useTemplateRef } from 'vue'
import { SCheckoutSummary, type SOrderDetailsProps } from '@macmotp/sirius-ui-ecommerce'
import { SAlert, SBadge, SButton, SCard, SField, SForm, SIcon, SInput, SRadio, SSelect } from '@macmotp/sirius-ui-vue'
import { money, standardShippingCents, useDemoCart } from '../examples/useDemoCart'
import { cartHash } from '../routes'
import { finalizeDemoSummary } from '../examples/demoOrder'

const emit = defineEmits<{ confirm: [order: Omit<SOrderDetailsProps, 'orderNumber' | 'placedAt'>] }>()
const { items, estimateOrder, changeQuantity, remove } = useDemoCart()
const id = useId()
const outcome = useTemplateRef<HTMLElement>('outcome')
const countries = [
  { value: 'US', label: 'United States' },
  { value: 'CA', label: 'Canada' },
  { value: 'MX', label: 'Mexico' },
]
const addressFields = [
  { name: 'given-name', label: 'First name', required: true },
  { name: 'family-name', label: 'Last name', required: true },
  { name: 'organization', label: 'Company (optional)', fullWidth: true },
  { name: 'address-line1', label: 'Street address', required: true, fullWidth: true },
  { name: 'address-line2', label: 'Apartment or suite (optional)', fullWidth: true },
  { name: 'address-level2', label: 'City', required: true },
  { name: 'country', label: 'Country', required: true },
  { name: 'address-level1', label: 'State or province', required: true },
  { name: 'postal-code', label: 'Postal code', required: true },
  { name: 'tel', label: 'Phone number', required: true, fullWidth: true, type: 'tel' },
] as const
const deliveryMethods = [
  { value: 'standard', label: 'Standard', description: '4–7 business days', price: standardShippingCents },
  { value: 'express', label: 'Express', description: '2–3 business days', price: 1600 },
]
const paymentMethods = [
  { value: 'card', label: 'Credit or debit card' },
  { value: 'paypal', label: 'PayPal' },
]

const country = shallowRef('US')
const delivery = shallowRef(deliveryMethods[0].value)
const payment = shallowRef(paymentMethods[0].value)
const selectedDelivery = computed(() => deliveryMethods.find(method => method.value === delivery.value) ?? deliveryMethods[0])
const summary = computed(() => estimateOrder(selectedDelivery.value.price))

function confirmOrder(event: SubmitEvent) {
  if (!items.value.length || !(event.target instanceof HTMLFormElement)) return
  const fields = new FormData(event.target)
  const field = (name: string) => String(fields.get(name) ?? '').trim()
  const address = [
    [field('given-name'), field('family-name')].filter(Boolean).join(' '),
    field('organization'),
    field('address-line1'),
    field('address-line2'),
    [field('address-level2'), [field('address-level1'), field('postal-code')].filter(Boolean).join(' ')].filter(Boolean).join(', '),
    countries.find(option => option.value === country.value)?.label ?? '',
  ].filter(Boolean)

  emit('confirm', {
    items: items.value,
    summary: finalizeDemoSummary(summary.value),
    delivery: {
      status: 'placed',
      method: selectedDelivery.value.label,
      estimate: selectedDelivery.value.description,
      address,
      email: field('email'),
    },
    paymentMethod: payment.value === 'card' ? 'Demo card ending in 4242' : 'Demo PayPal',
  })
}

async function removeItem(itemId: string | number) {
  remove(itemId)
  if (items.value.length) return
  await nextTick()
  outcome.value?.focus()
}
</script>

<template>
  <SCard v-if="!items.length" class="max-w-2xl" bento="top-right">
    <template #header>
      <h2 ref="outcome" tabindex="-1" class="m-0 text-xl font-semibold focus:outline-none">
        Your cart is empty
      </h2>
    </template>
    <p class="m-0 text-sm text-content-muted">Add an item before checking out.</p>
    <template #footer>
      <SButton href="#category" variant="solid">Continue shopping</SButton>
    </template>
  </SCard>

  <SForm v-else aria-label="Checkout" class="lg:grid-cols-[minmax(0,1fr)_minmax(21rem,26rem)] lg:gap-8" @submit.prevent="confirmOrder">
    <div class="grid min-w-0 gap-4 sm:gap-5">
      <SCard>
        <template #header><h2 class="m-0 text-lg font-semibold">Contact</h2></template>
        <SField v-slot="{ control }" label="Email address" required>
          <SInput v-bind="control" name="email" type="email" autocomplete="email" />
        </SField>
      </SCard>

      <SCard>
        <template #header><h2 class="m-0 text-lg font-semibold">Shipping address</h2></template>
        <div class="grid gap-4 sm:grid-cols-2">
          <SField
            v-for="field in addressFields"
            :key="field.name"
            v-slot="{ control }"
            :label="field.label"
            :required="'required' in field"
            :full-width="'fullWidth' in field"
          >
            <SSelect v-if="field.name === 'country'" v-bind="control" v-model="country" name="country" autocomplete="shipping country" :options="countries" />
            <SInput v-else v-bind="control" :name="field.name" :type="'type' in field ? field.type : 'text'" :autocomplete="`shipping ${field.name}`" />
          </SField>
        </div>
      </SCard>

      <SCard>
        <template #header><h2 :id="`${id}-delivery`" class="m-0 text-lg font-semibold">Delivery method</h2></template>
        <fieldset :aria-labelledby="`${id}-delivery`" class="m-0 grid min-w-0 gap-3 border-0 p-0 sm:grid-cols-2">
          <SRadio
            v-for="method in deliveryMethods"
            :key="method.value"
            v-model="delivery"
            name="delivery"
            :value="method.value"
            :description="method.description"
            class="rounded-2xl border border-solid p-4"
            :class="delivery === method.value ? 'border-primary bg-primary-soft' : 'border-line bg-canvas'"
          >
            <span class="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              {{ method.label }}
              <SBadge size="sm" :variant="delivery === method.value ? 'solid' : 'soft'">{{ money(method.price) }}</SBadge>
            </span>
          </SRadio>
        </fieldset>
      </SCard>

      <SCard>
        <template #header><h2 :id="`${id}-payment`" class="m-0 text-lg font-semibold">Payment</h2></template>
        <div class="grid gap-4">
          <fieldset :aria-labelledby="`${id}-payment`" class="m-0 flex min-w-0 flex-wrap gap-x-6 gap-y-3 border-0 p-0">
            <SRadio v-for="method in paymentMethods" :key="method.value" v-model="payment" name="payment" :value="method.value" :label="method.label" />
          </fieldset>
          <template v-if="payment === 'card'">
            <SAlert title="Demo payment" :icon="false">This checkout uses a sample card. No payment is collected.</SAlert>
            <div class="grid gap-4 sm:grid-cols-2">
              <SField v-slot="{ control }" label="Card number" full-width>
                <SInput v-bind="control" model-value="4242 4242 4242 4242" readonly />
              </SField>
              <SField v-slot="{ control }" label="Name on card" full-width>
                <SInput v-bind="control" model-value="Acme Demo" readonly />
              </SField>
              <SField v-slot="{ control }" label="Expiration">
                <SInput v-bind="control" model-value="12 / 30" readonly />
              </SField>
              <SField v-slot="{ control }" label="Security code">
                <SInput v-bind="control" model-value="•••" readonly />
              </SField>
            </div>
          </template>
          <SAlert v-else title="Demo payment" :icon="false">PayPal is simulated here. No sign-in or payment is required.</SAlert>
        </div>
      </SCard>
    </div>

    <SCheckoutSummary
      :items="items"
      :summary="summary"
      class="lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto"
      @quantity-change="changeQuantity"
      @remove="removeItem"
    >
      <template #actions>
        <SButton type="submit" variant="solid" full-width class="text-on-primary!">Confirm demo order</SButton>
        <SButton :href="cartHash" variant="ghost" full-width class="mt-1">
          <template #leading><SIcon name="chevronLeft" /></template>
          Back to cart
        </SButton>
      </template>
    </SCheckoutSummary>
  </SForm>
</template>
