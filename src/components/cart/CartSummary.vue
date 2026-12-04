<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  subtotal: {
    type: Number,
    default: 0,
  },
})

const shippingOptions = [
  { id: 'free', label: 'Free shipping', cost: 0, display: '$0.00' },
  { id: 'express', label: 'Express shipping', cost: 15, display: '+$15.00' },
  { id: 'pickup', label: 'Pick Up', cost: 21, display: '$21.00' },
]

const selectedShipping = ref('free')

const shippingCost = computed(() => {
  const option = shippingOptions.find((item) => item.id === selectedShipping.value)
  return option ? option.cost : 0
})

const total = computed(() => props.subtotal + shippingCost.value)

const formatPrice = (value) => `$${Number(value || 0).toFixed(2)}`
</script>

<template>
  <div class="rounded-[6px] border border-neutral-07 p-6">
    <h2 class="text-heading-7 font-medium text-neutral-07">Cart summary</h2>

    <div class="mt-5 flex flex-col gap-3">
      <label
        v-for="option in shippingOptions"
        :key="option.id"
        class="flex w-full cursor-pointer items-center justify-between rounded-md border border-neutral-07 px-4 py-3 text-body-6 text-neutral-07"
      >
        <span class="flex items-center gap-3">
          <input
            v-model="selectedShipping"
            type="radio"
            name="shipping"
            :value="option.id"
            class="size-4 shrink-0 accent-neutral-07"
          />
          <span :class="selectedShipping === option.id ? 'font-semibold' : 'font-normal'">
            {{ option.label }}
          </span>
        </span>
        <span>{{ option.display }}</span>
      </label>
    </div>

    <div class="mt-6 flex items-center justify-between text-body-6 text-neutral-07">
      <span>Subtotal</span>
      <span class="font-bold">{{ formatPrice(subtotal) }}</span>
    </div>

    <div class="my-5 h-px bg-[#EAEAEA]" />

    <div class="flex items-center justify-between text-heading-7 font-semibold text-neutral-07">
      <span>Total</span>
      <span>{{ formatPrice(total) }}</span>
    </div>

    <RouterLink
      :to="{ name: 'cart-checkout' }"
      class="mt-6 flex w-full items-center justify-center rounded-md bg-neutral-07 py-3 text-body-5 font-medium text-white transition-colors hover:bg-neutral-06"
    >
      Checkout
    </RouterLink>
  </div>
</template>
