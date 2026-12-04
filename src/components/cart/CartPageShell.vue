<script setup>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import CartTabs from './CartTabs.vue'
</script>

<template>
  <div dir="ltr" class="flex min-h-screen flex-col bg-white font-primary text-neutral-07">
    <Header />

    <main class="flex-1 px-6 pb-20 pt-14 sm:px-10 lg:px-20">
      <h1 class="text-center text-heading-3 font-medium text-neutral-07">Cart</h1>

      <CartTabs class="mx-auto mt-10 max-w-3xl" />

      <div class="mx-auto mt-14 w-full max-w-7xl">
        <slot />
      </div>
    </main>

    <Footer />
  </div>
</template>
