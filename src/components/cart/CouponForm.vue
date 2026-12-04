<script setup>
import { ref } from 'vue'
import { TicketPercent } from 'lucide-vue-next'

const coupon = ref('')

const applyCoupon = () => {}
</script>

<template>
  <section class="mt-16 max-w-md">
    <h2 class="text-heading-7 font-medium text-neutral-07">Have a coupon?</h2>
    <p class="mt-2 text-body-6 text-neutral-04">Add your coupon code and apply it at checkout.</p>

    <form
      class="mt-4 flex items-center gap-3 border border-[#6C7275] px-4 py-3"
      @submit.prevent="applyCoupon"
    >
      <TicketPercent class="size-5 shrink-0 text-neutral-04" />
      <input
        v-model="coupon"
        type="text"
        aria-label="Coupon code"
        placeholder="Coupon code"
        class="w-full bg-transparent text-body-6 text-neutral-07 outline-none placeholder:text-neutral-04"
      />
      <button type="submit" class="shrink-0 text-body-6 font-semibold text-neutral-07">
        Apply
      </button>
    </form>
  </section>
</template>
