<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import searchIcon from '@/assets/icons/search 02.svg'
import accountIcon from '@/assets/icons/user-circle.svg'
import cartIcon from '@/assets/icons/Cart Button.svg'
import { useCartStore } from '@/stores/cart.store'

const isMobileMenuOpen = ref(false)
const { totalItems } = storeToRefs(useCartStore())

const navigationItems = [
  { label: 'Home', href: '/', isCurrent: false },
  { label: 'Shop', href: '/shop', isCurrent: true },
  { label: 'Product', href: '/product', isCurrent: false },
  { label: 'Contact Us', href: '/contact', isCurrent: false },
]
</script>

<template>
  <header class="relative flex w-full items-center justify-between px-6 py-4 sm:px-10 lg:px-20">
    <div class="flex items-center gap-2">
      <button
        type="button"
        class="flex size-6 items-center justify-center md:hidden"
        :aria-label="isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'"
        aria-controls="main-navigation"
        :aria-expanded="isMobileMenuOpen"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <svg
          class="size-6"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M7 8H17M7 12H17M7 16H17"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </button>

      <a href="/" class="shrink-0 text-xl font-semibold text-black" aria-label="3legant home">
        3legant.
      </a>
    </div>

    <nav
      id="main-navigation"
      aria-label="Main navigation"
      class="absolute left-0 top-full z-20 w-full border-t border-neutral-03 bg-white px-6 py-4 md:static md:w-auto md:border-0 md:bg-transparent md:p-0"
      :class="isMobileMenuOpen ? 'block' : 'hidden md:block'"
    >
      <ul class="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-8">
        <li v-for="item in navigationItems" :key="item.label">
          <a
            :href="item.href"
            class="text-body-7 font-semibold transition-colors"
            :class="item.isCurrent ? 'text-neutral-07' : 'text-neutral-04 hover:text-neutral-07'"
            :aria-current="item.isCurrent ? 'page' : undefined"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </nav>

    <div class="flex shrink-0 items-center gap-3 sm:gap-4">
      <button
        type="button"
        class="hidden size-6 items-center justify-center md:flex"
        aria-label="Search"
      >
        <img :src="searchIcon" alt="" class="size-6" />
      </button>
      <button
        type="button"
        class="hidden size-6 items-center justify-center md:flex"
        aria-label="Account"
      >
        <img :src="accountIcon" alt="" class="size-6" />
      </button>
      <RouterLink
        to="/cart"
        class="relative flex h-7 w-[50px] shrink-0 items-center"
        :aria-label="`Shopping cart, ${totalItems} ${totalItems === 1 ? 'item' : 'items'}`"
      >
        <span class="block h-7 w-8 overflow-hidden" aria-hidden="true">
          <img :src="cartIcon" alt="" class="h-7 w-[50px] max-w-none object-left object-none" />
        </span>
        <span
          class="absolute left-7 top-0 flex size-5 items-center justify-center rounded-full bg-neutral-07 text-[10px] font-semibold leading-none text-white"
          aria-hidden="true"
        >
          {{ totalItems > 99 ? '99+' : totalItems }}
        </span>
      </RouterLink>
    </div>
  </header>
</template>
