<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const tabs = [
  { number: 1, label: 'Shopping cart', name: 'cart' },
  { number: 2, label: 'Checkout details', name: 'cart-checkout' },
  { number: 3, label: 'Order completed', name: 'cart-order-completed' },
]

const isActive = (name) => route.name === name
</script>

<template>
  <nav aria-label="Cart steps" class="flex items-stretch justify-center gap-6">
    <RouterLink
      v-for="tab in tabs"
      :key="tab.number"
      :to="{ name: tab.name }"
      class="flex min-w-36 flex-col items-center gap-2 sm:min-w-44"
    >
      <span class="flex items-center gap-2">
        <span
          class="flex size-8 items-center justify-center rounded-full text-body-6 font-semibold text-white"
          :class="isActive(tab.name) ? 'bg-neutral-07' : 'bg-[#B1B5C3]'"
        >
          {{ tab.number }}
        </span>
        <span
          class="text-body-5"
          :class="isActive(tab.name) ? 'font-semibold text-neutral-07' : 'text-neutral-04'"
        >
          {{ tab.label }}
        </span>
      </span>
      <span class="h-px w-full" :class="isActive(tab.name) ? 'bg-neutral-07' : 'bg-[#B1B5C3]'" />
    </RouterLink>
  </nav>
</template>
